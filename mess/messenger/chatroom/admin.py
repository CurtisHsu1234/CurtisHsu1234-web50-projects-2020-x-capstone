from django.contrib import admin
from .models import user, Chat_room, Chat, Chat_room_member

# Register your models here.

admin.site.register(user)
admin.site.register(Chat_room)
admin.site.register(Chat)
admin.site.register(Chat_room_member)