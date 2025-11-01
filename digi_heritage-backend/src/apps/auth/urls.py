from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .services import UnifiedSearchView

from .views import (
    UserRegisterView,
    UserLoginView,
    UserLogoutView,
    UserDetailsView,
    UserRetrieveView,
    UserListView,
    UserUpdateView,
    UserChangePasswordView,
    UserDeleteView,
    GoogleAuthView,
    SendMailView,
)

urlpatterns = [
    path("google/", GoogleAuthView.as_view(), name="google-auth-api"),
    path("register/", UserRegisterView.as_view(), name="user-register-api"),
    path("login/", UserLoginView.as_view(), name="user-login-api"),
    path(
        "token/refresh/", TokenRefreshView.as_view(), name="token-refresh-api-endpoint"
    ),
    path("logout/", UserLogoutView.as_view(), name="user-logout-api"),
    path("details/", UserDetailsView.as_view(), name="user-details-api"),
    path("retrieve/<uuid:pk>/", UserRetrieveView.as_view(), name="user-retrieve-api"),
    path("list/", UserListView.as_view(), name="user-list-api"),
    path("update/<uuid:pk>/", UserUpdateView.as_view(), name="user-update-api"),
    path(
        "change/password/",
        UserChangePasswordView.as_view(),
        name="user-change-password-api",
    ),

    path(
        "delete/<uuid:pk>/",
        UserDeleteView.as_view(),
        name="user-delete-api",
    ),
    path('send-email/', SendMailView.as_view(), name='send-email'),
    path('search/', UnifiedSearchView.as_view(), name='unified-search-api'),
]