from rest_framework import serializers, exceptions
from src.apps.auth.models import User, Role
from django.contrib.auth.models import Permission
from django.db import transaction
from src.apps.common.otp import OTPhandlers, OTPAction
from src.apps.common.serializers import DynamicSerializer
from django.db.models import Q
from src.apps.blogs.serializers import BlogPostSerializer



class UserRegisterSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = (
            "first_name",
            "last_name",
            "username",
            "email",
            "password",
            "role",
            "phone_number",
        )

    def create(self, validated_data):
        first_name = validated_data.get("first_name", None)
        last_name = validated_data.get("last_name", None)
        username = validated_data.get("username", None)
        email = validated_data.get("email", None)
        password = validated_data.get("password", None)
        role = validated_data.get("role", Role.USER)
        phone_number = validated_data.get("phone_number", None)
        with transaction.atomic():
            user: User = User.objects.create_user(
                first_name=first_name,
                last_name=last_name,
                username=username,
                email=email,
                password=password,
                phone_number=phone_number,
                role=role,
            )
        return user


class UserLoginSerializer(serializers.Serializer):

    username = serializers.CharField(max_length=255, required=True, allow_blank=False)
    password = serializers.CharField(max_length=255, required=True, allow_blank=False)

    def validate(self, attrs):
        username = attrs.get("username", None)
        password = attrs.get("password", None)

        if username is None or password is None:
            raise serializers.ValidationError({"msg": "Username or password missing"})

        try:
            user: User = User.objects.get(username=username)
        except User.DoesNotExist:
            raise serializers.ValidationError({"msg": "Invalid username or password"})

        if user.check_password(password):
            attrs["user"] = user
        else:
            attrs["user"] = None
            raise serializers.ValidationError({"msg": "Invalid username or password"})

        return attrs



class UserLogoutSerializer(serializers.Serializer):

    refresh = serializers.CharField(
        max_length=255 * 2, required=True, allow_blank=False
    )


class UserSerializer(DynamicSerializer):
    image = serializers.ImageField(required=False, allow_null=True)

    class Meta:
        model = User
        fields = (
            "id",
            "first_name",
            "last_name",
            "username",
            "email",
            "image",
            "status",
            "role",
            "phone_number",
        )

    def update(self, instance: User, validated_data):
        for attr, value in validated_data.items():
            if attr == "image":
                if value is None:
                    instance.image = None  # type: ignore
                else:
                    instance.image = value
            else:
                setattr(instance, attr, value)

        instance.save()

        if instance.status == "inactive":
            instance.teams.clear()  # type: ignore

        return instance


class UserDetailSerializer(serializers.ModelSerializer):
    # include blog posts authored by the user
    blog_posts = BlogPostSerializer(many=True, read_only=True)

    class Meta:
        model = User
        fields = (
            "id",
            "first_name",
            "last_name",
            "username",
            "email",
            "image",
            "role",
            "phone_number",
            "status",
            "date_joined",
            "blog_posts",
        )



class UserChangePasswordSerializer(serializers.Serializer):
    username = serializers.CharField(max_length=255, required=True, allow_blank=False)
    old_password = serializers.CharField(
        max_length=255, required=True, allow_blank=False
    )
    new_password = serializers.CharField(
        max_length=255, required=True, allow_blank=False
    )

    def validate(self, attrs):
        username = attrs.get("username", None)
        old_password = attrs.get("old_password", None)
        new_password = attrs.get("new_password", None)

        if old_password is None or new_password is None:
            raise serializers.ValidationError(
                {"msg": "Old password or new password missing"}
            )

        try:
            user: User = User.objects.get(username=username)
        except User.DoesNotExist:
            raise serializers.ValidationError({"msg": "Invalid username or password"})

        if not user.check_password(old_password):
            raise serializers.ValidationError({"msg": "Invalid username or password"})

        user.set_password(new_password)
        user.save()

        attrs["user"] = user

        return attrs


   