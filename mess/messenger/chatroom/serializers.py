from .models import user, Chat_room, Chat
from rest_framework import serializers



class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = user
        fields = ['user_id', 'email']


class Chat_roomSerializer(serializers.ModelSerializer):
    room_member = UserSerializer(many=True)

    class Meta:
        model = Chat_room
        fields = ['time_created', 'room_member']


class ChatSerializer(serializers.ModelSerializer):
    sender = UserSerializer()
    recipient = UserSerializer()
    chatroom = Chat_roomSerializer()

    class Meta:
        model = Chat
        fields = ['sender', 'recipient', 'content', 'timestamp', 'chatroom']












# class UserSerializer(serializers.HyperlinkedModelSerializer):
#     class Meta:
#         model = User
#         fields = ['url', 'user_id', 'user_name']


# class Chat_roomSerializer(serializers.HyperlinkedModelSerializer):
#     class Meta:
#         model = Chat_room
#         fields = ['url','time_created', 'room_member']


# class ChatSerializer(serializers.HyperlinkedModelSerializer):
#     class Meta:
#         model = Chat
#         fields = ['url','sender', 'recipient', 'content', 'timestamp', 'chatroom']