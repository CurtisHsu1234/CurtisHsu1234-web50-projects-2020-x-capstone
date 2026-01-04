import React from 'react';
import './App.css';
//import { useParams } from "react-router";
import Cookies from 'js-cookie';

import { w3cwebsocket as W3CWebSocket } from "websocket";
import Content from './content';

function Set() {
    //let { id } = useParams();
    //localStorage.setItem(window.location.href, id);

    return <div></div>;
}



class room extends React.Component{    
    constructor(props) {
        super(props);
        this.state = {
            value: '',
            url: ''
            //room_id: window.location.href
        };

        this.handleChange = this.handleChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
    }


    componentWillMount() {
        let num = localStorage.getItem(window.location.href);
    
        fetch(`http://127.0.0.1:8000/${num}/${Cookies.get('your_user_id')}`)
        .then(response => response.json())
        .then(message => {
            console.log(message);

            this.setState({url: `http://127.0.0.1:3000/${num}/${Cookies.get('your_user_id')}`});
            //localStorage.setItem(this.state.url, num);
            // console.log(users[0].email);                       
        });


        

        fetch(`http://127.0.0.1:8000/chatroom_id/${num}/${Cookies.get('your_user_id')}`)
        .then(response => response.json())
        .then(chatroom_idd => {

            console.log(chatroom_idd);
            this.setState({chatroom_id: chatroom_idd.chatroom_id})   

            
            const chatsocket = new W3CWebSocket(
                'ws://'
                + '127.0.0.1:8000'
                + '/ws/'
                + `${chatroom_idd.chatroom_id}`
                + '/'
            );
            
            this.setState({chatsocket:chatsocket});
           
    
            chatsocket.onopen = () => {
                console.log('WebSocket Client Connected');
            };
    
            chatsocket.onmessage = (event) => {
                const dataFromServer = JSON.parse(event.data);
    
                console.log('got reply (data from server)! ', dataFromServer);
                // if (dataFromServer.type === "message") {
                  
                // }         
            }
    
            chatsocket.onclose = (event) => {
                console.error('Chat socket closed unexpectedly');
            };

            
        });
    }
    


    componentDidMount() {
        

        //console.log(`here${this.state.chatroom_id}`);


        
    }




    handleSubmit(event) {
        console.log(`here${this.state.chatroom_id}`);


        if (this.state.value !== '') {
            const data = {content: this.state.value};
            let num = localStorage.getItem(window.location.href);
            console.log(num);            
            
            //websocket
            this.state.chatsocket.send(JSON.stringify({
                'message': this.state.value, 'user_id': parseInt(Cookies.get('your_user_id')),
                'timestamp': Date().toLocaleString(),'email': Cookies.get('your_email')
            }));



            fetch(`http://127.0.0.1:8000/api/${num}/${Cookies.get('your_user_id')}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data),
                }                        
            )
            .then(response => response.json())
            .then(data => {
                console.log(data);
            })

            this.setState({value: ''});
        }

        event.preventDefault();
    }

    handleChange(event) {     
        this.setState({value: event.target.value});
    }


    render() {
        return (
            
            <div className="messenger_div">                
                <Set />                 
                <div className="iframe_div">
               
                    {/* <iframe allowfullscreen="true"> */}

                    <div className='iframe'>
                        <Content />
                    </div>

                    {/* </iframe> */}
                  
                </div>

                <div className="input_div">
                    <form onSubmit={this.handleSubmit}>                                               
                        <input type="text" className="message_text_input" value={this.state.value} onChange={this.handleChange} autoFocus/>                           
                    </form>
                </div>
            </div>
        );
    }
}




export default room;


