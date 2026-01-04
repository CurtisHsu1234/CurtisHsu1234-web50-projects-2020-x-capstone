from django.urls import path
from . import views

urlpatterns = [
    path("<int:number>/<int:your_id>", views.index, name="index"), 
    path("api/<int:number>/<int:your_id>", views.api, name="api"), 
    path("login", views.login_view, name="login"),
    path("register", views.register, name="register"),   
    path("logout", views.logout_view, name="logout"),
    path("list/<int:number>", views.list, name="list"),
    path("", views.main, name="main"),
    path("chatroom_id/<int:number>/<int:your_id>", views.chatroom_id, name="chatroom_id"),





    path("chat/", views.chat, name="chat"),
    path('chat/<str:room_name>/', views.room, name='room'),

]