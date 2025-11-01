from django.utils import timezone
from django.utils.crypto import get_random_string
from django.contrib.auth import get_user_model
from rest_framework import generics, status, exceptions
from rest_framework.views import APIView
from drf_spectacular.utils import extend_schema
from drf_spectacular.types import OpenApiTypes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from decouple import config
from google.oauth2 import id_token as google_id_token
from google.auth.transport import requests
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from src.apps.common.tasks import send_user_mail


from .serializers import (
    UserRegisterSerializer,
    UserLoginSerializer,
    UserLogoutSerializer,
    UserSerializer,
    UserChangePasswordSerializer,
    UserDetailSerializer,
)
from .permissions import IsSuperAdminOrAdmin, IsSelfOrAdmin
from .models import User, Role
from src.apps.common.tasks import send_user_mail
from src.apps.auth.filters import UserFilter

User = get_user_model()


# ================= Google Authentication =================
class GoogleAuthView(APIView):

    @extend_schema(responses=OpenApiTypes.OBJECT)
    def post(self, request):
        id_token_from_frontend = request.data.get("id_token")
        if not id_token_from_frontend:
            return Response({"error": "ID token is required"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            idinfo = google_id_token.verify_oauth2_token(
                id_token_from_frontend,
                requests.Request(),
                config('GOOGLE_CLIENT_ID')
            )
        except ValueError as e:
            return Response({"error": "Invalid ID token", "details": str(e)}, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({"error": "Google token verification failed", "details": str(e)},
                            status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        email = idinfo.get("email")
        name = idinfo.get("name", "")
        if not email:
            return Response({"error": "Email not provided by Google"}, status=status.HTTP_400_BAD_REQUEST)

        user, created = User.objects.get_or_create(
            email=email,
            defaults={"username": email.split("@")[0], "first_name": name}
        )

        refresh = RefreshToken.for_user(user)
        return Response({
            "refresh": str(refresh),
            "access": str(refresh.access_token),
            "user": {"id": user.id, "email": user.email, "username": user.username},
        }, status=status.HTTP_200_OK)


# ================= User Registration =================
class UserRegisterView(generics.CreateAPIView):
    serializer_class = UserRegisterSerializer
    permission_classes = []

    def post(self, request, *args, **kwargs):
        if request.data.get("role") in [Role.STAFF, Role.ADMIN]:
            request.data["password"] = get_random_string(
                length=8,
                allowed_chars="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
            )

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        headers = self.get_success_headers(serializer.data)

        if request.data.get("role") in [Role.STAFF, Role.ADMIN]:
            send_user_mail.delay(
                subject="Welcome to Our Platform",
                recipients=[serializer.data["email"]],
                message=(
                    f"Hello {serializer.data['first_name']},\n\n"
                    f"Your account has been created successfully.\n"
                    f"Your temporary Username: {serializer.data['username']}\n"
                    f"Your temporary Password: {request.data['password']}\n"
                    "Please log in and change your password.\n\n"
                    "Best regards,\nThe Team"
                ),
            )

        return Response({"msg": "User registration successful"}, status=status.HTTP_201_CREATED, headers=headers)


# ================= User Login =================
class UserLoginView(generics.GenericAPIView):
    serializer_class = UserLoginSerializer
    permission_classes = []

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data.get("user")

        user.is_active = True
        user.last_login = timezone.now()
        user.save()

        token = TokenObtainPairSerializer.get_token(user)
        return Response({
            "refresh": str(token),
            "access": str(token.access_token),
            "role": user.role,
            "msg": "User logged in successful",
            "details": UserSerializer(user).data,
        }, status=status.HTTP_200_OK)


# ================= User Logout =================
class UserLogoutView(generics.GenericAPIView):
    serializer_class = UserLogoutSerializer
    permission_classes = [IsAuthenticated]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        refresh_token = serializer.validated_data.get("refresh")
        if not refresh_token:
            raise exceptions.APIException({"error": "Refresh token is required"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            token = RefreshToken(refresh_token)
            token.blacklist()
            request.user.status = False
            request.user.save()
            return Response({"msg": "User logged out successful"}, status=status.HTTP_200_OK)
        except Exception as e:
            raise exceptions.APIException({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)


# ================= User Retrieval =================
class UserRetrieveView(generics.RetrieveAPIView):
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        pk = self.kwargs.get("pk")
        try:
            return User.objects.get(id=pk)
        except User.DoesNotExist:
            raise exceptions.NotFound({"error": "User does not exist"})

    def get_queryset(self):
        return User.objects.all()


class UserDetailsView(generics.RetrieveAPIView):
    serializer_class = UserDetailSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user

    def get_queryset(self):
        return User.objects.all()


# ================= User List =================
class UserListView(generics.ListAPIView):
    serializer_class = UserDetailSerializer
    filterset_class = UserFilter

    def get_queryset(self):
        return User.objects.all()


# ================= User Update =================
class UserUpdateView(generics.UpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]
    lookup_field = "pk"

    def get_object(self):
        pk = self.kwargs.get("pk")
        if not pk:
            raise exceptions.ValidationError({"error": "User ID is required"})
        try:
            return User.objects.get(id=pk)
        except User.DoesNotExist:
            raise exceptions.NotFound({"error": "User does not exist"})

    def get_queryset(self):
        return User.objects.all()


# ================= User Change Password =================
class UserChangePasswordView(generics.GenericAPIView):
    serializer_class = UserChangePasswordSerializer
    permission_classes = [IsSelfOrAdmin]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data.get("user")

        if user:
            token = TokenObtainPairSerializer.get_token(user)
            return Response({
                "refresh": str(token),
                "access": str(token.access_token),
                "msg": "Password changed successfully"
            }, status=status.HTTP_200_OK)

        return Response({"msg": "Password not changed"}, status=status.HTTP_200_OK)


# ================= User Delete =================
class UserDeleteView(generics.DestroyAPIView):
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        if not self.request.user.is_superuser:
            raise exceptions.PermissionDenied({"error": "You do not have permission to delete users"})

        user_id = self.kwargs.get("pk")
        try:
            user = User.objects.get(id=user_id)
            if user.is_superuser:
                raise exceptions.PermissionDenied({"error": "Cannot delete superuser"})
            return user
        except User.DoesNotExist:
            raise exceptions.NotFound({"error": "User does not exist"})



class SendMailView(APIView):

    def post(self, request, *args, **kwargs):
        subject = request.data.get('subject', 'Default Subject')
        message = request.data.get('message', 'Hello from Django + Celery!')
        recipients = request.data.get('recipients', ['user@example.com'])

        # Validate recipient list
        if not isinstance(recipients, list) or not recipients:
            return Response(
                {"error": "Recipients must be a non-empty list."},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Queue the task
        send_user_mail.delay(subject, message, recipients)

        return Response(
            {"status": "Email task has been queued successfully."},
            status=status.HTTP_202_ACCEPTED
        )
