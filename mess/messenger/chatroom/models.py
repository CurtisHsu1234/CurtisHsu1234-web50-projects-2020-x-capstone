from django.db import models
from django.contrib.auth.models import AbstractUser

#class Use(AbstractUser):
    #pass


class user(models.Model):
    user_id = models.IntegerField()
    email = models.EmailField(max_length=254, blank=True)

    def __str__(self):
        return f"{self.email}"
    

class Chat_room(models.Model):
    time_created = models.DateTimeField(auto_now_add=True)
    room_member = models.ManyToManyField(user, blank=True, related_name="my_chatrooms")



class Chat(models.Model):
    sender = models.ForeignKey(user, models.PROTECT, related_name='sender_chats', blank=True)
    recipient = models.ForeignKey(user, models.PROTECT, related_name='recipient_chats', blank=True)
    content = models.TextField(blank=True)
    timestamp = models.DateTimeField(auto_now_add=True)
    chatroom = models.ForeignKey(Chat_room, models.PROTECT, blank=True, related_name="chatroom_messages")


class Chat_room_member(models.Model):
    chat_room_id = models.IntegerField()
    member_one_id = models.IntegerField()
    member_two_id = models.IntegerField()
    
  