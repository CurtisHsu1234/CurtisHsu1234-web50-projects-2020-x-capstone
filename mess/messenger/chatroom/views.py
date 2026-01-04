from .models import user, Chat_room, Chat, Chat_room_member
from rest_framework import viewsets
from rest_framework import permissions
from .serializers import UserSerializer, Chat_roomSerializer, ChatSerializer
from django.views.decorators.csrf import csrf_exempt

from rest_framework.parsers import JSONParser
from rest_framework.renderers import JSONRenderer
from django.http import HttpResponse, JsonResponse
from rest_framework.request import Request
from rest_framework.decorators import api_view
from rest_framework.response import Response
import io, json

from django.views.decorators.clickjacking import xframe_options_exempt

from django.contrib.auth.models import User
from django.db import IntegrityError
from django.shortcuts import HttpResponse, HttpResponseRedirect, render, redirect
from django.contrib.auth import authenticate, login, logout
from django.urls import reverse


@xframe_options_exempt
@csrf_exempt
@api_view(['GET', 'POST'])
def api(request, number, your_id):
    # if request.user.is_authenticated:

        query1 = Chat_room_member.objects.filter(member_one_id=number, member_two_id=your_id)
        query2 = Chat_room_member.objects.filter(member_one_id=your_id, member_two_id=number)

                
        if request.method == 'GET':
            
            room_id = -1
            if query1.count() == 1:
                room_id = query1[0].chat_room_id
            else:
                room_id = query2[0].chat_room_id


            #if Chat_room.objects.filter(id = 1).count() != 0:
            chatroom = Chat_room.objects.filter(id = room_id)
            chat = Chat.objects.filter(chatroom = chatroom[0])

            serializer = ChatSerializer(chat, many=True)
            return JsonResponse(serializer.data, safe=False)               

            #######
            #return HttpResponse("no data")
            
        elif request.method == 'POST':

            room_id = -1
            if query1.count() == 1:
                room_id = query1[0].chat_room_id
            elif query2.count() == 1:
                room_id = query2[0].chat_room_id

            stream = io.BytesIO(request.body)
            data = JSONParser().parse(stream)
            content = data.get("content")

            sender = user.objects.get(user_id=your_id)
            recipient = user.objects.get(user_id=number)
            chatroom = Chat_room.objects.get(id=room_id)
            chat = Chat(sender=sender, recipient=recipient, content=content, chatroom=chatroom)
            chat.save()
    
            return JsonResponse({"result":f"{content}"})


    # else:
    #     return HttpResponseRedirect(reverse("login"))



        #data = json.loads(request)        
        #return HttpResponse(data.get("content"))
        

        # serializer = ChatSerializer(data=data)
        # if serializer.is_valid():
        #     try:
        #         # type text request.POST['text']
        #         chat = serializer.save()
        #         return JsonResponse(serializer.validated_data, status=201)
        #     except:
        #         return JsonResponse(serializer.errors, status=400)
        # else: 
        #     return JsonResponse(serializer.errors, status=400)


def index(request, number, your_id):
    #if request.user.is_authenticated:

    query1 = Chat_room_member.objects.filter(member_one_id=number, member_two_id=your_id)
    query2 = Chat_room_member.objects.filter(member_one_id=your_id, member_two_id=number)

    if query1.count() == 0 and query2.count() == 0: 
        user1 = user.objects.get(user_id=your_id)
        user2 = user.objects.get(user_id=number)

        room = Chat_room()
        room.save()
        room.room_member.add(user1)
        room.room_member.add(user2)

        room_member = Chat_room_member(chat_room_id=room.id, member_one_id=user1.user_id, member_two_id=user2.user_id)
        room_member.save()


    #sess = request.session['num'] = f'{number}'
    return JsonResponse({"ok": "ok"},  status=200) 

    #return  HttpResponseRedirect(reverse("list"))

    # else:
    #     return HttpResponseRedirect(reverse("login"))



def register(request):
    if request.user.is_authenticated:      

        return HttpResponseRedirect(reverse("main"))

    if request.method == "POST":
        email = request.POST["email"]
        password = request.POST["password"]
        confirmation = request.POST["confirmation"]

        if password != confirmation:
            return render(request, "chatroom/register.html", {
                "message": "Passwords must match."
            })

        try: 
            userr = User.objects.create_user(email, email, password)
            userr.save()        
        except IntegrityError as e:
            print(e)
            return render(request, "chatroom/register.html", {
                "message": "Email address already taken."
            })
        

        user2 = user(user_id=userr.id, email=userr.email)
        user2.save()

        login(request, userr)

        response = HttpResponseRedirect(reverse("main"))
        response.set_cookie('your_user_id', request.user.id)
        response.set_cookie('your_email', request.user.email)

        return response
        
        #return redirect('http://127.0.0.1:3000')

    else:
        
        return render(request, "chatroom/register.html")



def login_view(request):    
    if request.user.is_authenticated:
        #users = user.objects.exclude(user_id=request.user.id)

        return redirect('http://127.0.0.1:3000')
    
    if request.method == "POST":
       
        email = request.POST["email"]
        password = request.POST["password"]
        user = authenticate(request, username=email, password=password)
      
        if user is not None:
            login(request, user)
            #return HttpResponseRedirect(reverse("main"))

            response = HttpResponseRedirect(reverse("main"))
            response.set_cookie('your_user_id', request.user.id)
            response.set_cookie('your_email', request.user.email)
            return response

        else:
            return render(request, "chatroom/login.html", {
                "message": "Invalid email and/or password."
            })
    else:
        return render(request, "chatroom/login.html")


def logout_view(request):
    logout(request)
    response = HttpResponseRedirect(reverse("login"))
    response.delete_cookie('your_user_id')
    response.delete_cookie('your_email')

    #return HttpResponseRedirect(reverse("login"))
    return response



def list(request, number):
    
    
    #if request.user.is_authenticated == False:    
    #number = request.COOKIES.get('your_user_id')


    users = user.objects.exclude(user_id=number)

    #response = render(request, "chatroom/list.html", {"users": users})
    #response.set_cookie('cookie_name', 'cookie_value')
    #return response

    serializer = UserSerializer(users, many=True)
    return JsonResponse(serializer.data, safe=False)  



    # else:
    #     return HttpResponseRedirect(reverse("login"))


def main(request):

    if request.user.is_authenticated:
        return redirect('http://127.0.0.1:3000')
    else:
        return HttpResponseRedirect(reverse("login"))



# class UserViewSet(viewsets.ModelViewSet):
#     """
#     API endpoint that allows users to be viewed or edited.
#     """
#     queryset = User.objects.all()
#     serializer_class = UserSerializer
#     permission_classes = [permissions.IsAuthenticated]


# class Chat_roomViewSet(viewsets.ModelViewSet):
#     """
#     API endpoint that allows groups to be viewed or edited.
#     """
#     queryset = Chat_room.objects.all()
#     serializer_class = Chat_roomSerializer
#     permission_classes = [permissions.IsAuthenticated]


# class ChatViewSet(viewsets.ModelViewSet):
#     """
#     API endpoint that allows groups to be viewed or edited.
#     """
#     queryset = Chat.objects.all()
#     serializer_class = ChatSerializer
#     permission_classes = [permissions.IsAuthenticated]


def chatroom_id(request, number, your_id): 

    query1 = Chat_room_member.objects.filter(member_one_id=number, member_two_id=your_id)
    query2 = Chat_room_member.objects.filter(member_one_id=your_id, member_two_id=number)

                
    if request.method == 'GET':
        
        room_id = -1
        if query1.count() == 1:
            room_id = query1[0].chat_room_id
        else:
            room_id = query2[0].chat_room_id
        

        return JsonResponse({"chatroom_id":f"{room_id}"})    













def chat(request):
    return render(request, 'chat/index.html')

def room(request, room_name):
    return render(request, 'chat/room.html', {
        'room_name': room_name
    })