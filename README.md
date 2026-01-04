
I am a applicant of Harvard College this year. I will add this project to my applicant portal. Pay more attention on my project details for more efficiency when reviewing my project for Harvard admissions. Thanks :)

My goal is to be a founder of a new social networking site in the future. Although new idea is the primary factor to succeed, programming skills is also important. I think the coding of a high performance chatroom on the social network is the most difficult. If I can complete a high performance chatroom, my programming skill will be fine.

The main function of my website is chat room. It is integration of Django Rest framework, React js, and Django Channels(WebSocket). 

# Warning
1. The total number of files of my project is over 50,000. I can't submit all of them. I got rejected by system when submitting.
2. The "mess" folder in the main directory is my django rest framework folder (my web backend). It is a complete version.
3. My "React(frontend)" folder's size is too big, so I just upload the folders that I have modified.
      1. You have to create a new React project by command "npx create-react-app messenger-frontend". Delete the "src" and "public" folders inside the new React "messenger-frontend" folder. And replace them by my own "src" and "public" folders in the main directory.(see more information on https://reactjs.org/tutorial/tutorial.html)
      2. You have to install 4 react modules by npm. The specifications are written in "requirements.txt".

## Operating System
Ubuntu (Linux)

## Advantages
1. Django Rest framework: fast. It uses APi without accessing database directly.
2. React: fast. It is single-page applications without redirecting pages. 


The frontend and the backend are seperated.
1. backend is set to port 8000. "mess" folder
2. frontend is set to port 3000. "messenger-frontend" folder

## Complexity
In the CS50 web course, I have learned Django and Javascript to creat websites. But I use Django Rest framework, React, and Django Channels in my project. This is a advanced or better method. Django Rest Framework is more like real world companies will do, requesting API for data. React is developed by Facebook. React is a really high-performance code than only using Javascript. I try to combine all these three frameworks together, so I think this is a pretty complex project.

## Distinctiveness
Although we have created a social network webite on project4, we haven't created a chat room yet. This chatroom is similar to real-world chatroom, but it is different from all the projects we have done in this course.

## Main django rest framework files: 
1. mess/messenger/chatroom/serializers.py
   - This file turns models(data) to json-like type. "Serializers allow complex data such as querysets and model instances to be converted to native Python datatypes that can then be easily rendered into JSON, XML or other content types. "
2. mess/messenger/chatroom/views.py
   - To handle all the api requests from the frontend.


## Main React files:
1. messenger-frontend/src/App.js
   - The class App in this file function as creating routers. React is a single page application. How can we create multiple pages? Unlike Django creating multiple html pages, React creates multiple classes(React components), each class assigned to a route. 
   - The class li function as listing all the users that you can chat with on this wesite.
2. messenger-frontend/src/components/room.js
   - This file functions as typing and sending messages. Look at the code (`<div> <Content /> </div>`) below in this file. This code is a main block revealing messages in a chat room.`<Content />` is a class from content.js
3. messenger-frontend/src/components/content.js
   - Rendering all messages that have been created in the chatroom (chat history).

## Main django channels files:
1. mess/messenger/chatroom/consumers.py
   - This is a synchronous WebSocket consumer that accepts all connections, receives messages from its client, and echos those messages back to the same client. 
2. mess/messenger/chatroom/routing.py
   - Each chatroom use websocket to send or receive messages. But there are a lot of chatrooms. The url defined in this file use parameter, `<room_name>`, help differentiate each chatroom's requests.


I have read tutorials of django rest framework and channels from official websites.
You can find relative codes there.
   1. https://channels.readthedocs.io/en/stable/tutorial/part_2.html
   2. https://www.django-rest-framework.org/tutorial/quickstart/#serializers

## Introduction to run my final project URL(Youtube)
   https://youtu.be/HeqI90t4SNU

## Steps to run the project
Maybe there will be a error when running the backend, first. So run the frontend first!
- frontend
   1. create a new React project
      - run command "npx create-react-app messenger-frontend"
   2. delete two folders, src and public, inside the messenger-frontend folder.
   3. replaced by my own src and public folders
   4. change the directory to messenger-frontend/ 
   5. run command "npm install websocket"
   6. run command "npm install js-cookie --save"
   7. run command "npm install --save react-router-dom"
   8. run command "npm start"

- backend(directory mess/)
   1. go to mess/
      1. run command "source env/bin/activate"
      2. run command "docker run -p 6379:6379 -d redis:5"
   2. and then run command "python3 manage.py makemigrations, migrate, and runserver"
   3. You maybe have to install Django Rest Framework and Django Channels modules. Go to read the specifications in the requirements.txt. All the Django Rest Framework and Django Channels files
   are in the same folder(mess/). When installing modules, please change directory to mess/, and run command "source env/bin/activate", first.

## How to run backend?
   I have created a virtual environment. You must run all the commands on the virtual environment.
1. go to "mess/"
   and run command: source env/bin/activate

## How to run frontend?  
1. go to "messenger-frontend"
   and run command: npm start

## How to run websocket?(django channel tutorial part2)
1. We will use a channel layer that uses Redis as its backing store. To start a Redis server  on port 6379, run the following command:
"$ docker run -p 6379:6379 -d redis:5" (https://channels.readthedocs.io/en/stable/tutorial/part_2.html)


Although my website have a only main function: chat, how to implement and integrate three differents framework is pretty complicated. 

# Details

### Django rest framework
1. django-cors-headers 3.6.0. To permit accessing API from external websites

### React 
1. automatically scroll to bottom page when sending messages
2. pretty high performance without refreshing any pages
3. I don't use iframe. I use <div>component</div>.(maybe higher performance)
4. long messages won't overflow the divs. style: word-break: break-all

### Websocket
1. I use this framework to prevent from fetching api many times.

## Reminder
1. Don't use http://localhost, use http://127.0.0.1. I set local storages named "http://127.0.0.1"
2. //This project contains over 50,000 files. I'm not sure whether there were missing files when uploading.
3. The index page, http://127.0.0.1:3000/, will list all the user created on the web. You can chat with all of them. But there must be at least two user accounts created.
4. http://127.0.0.1:8000/ is your login page.
 
