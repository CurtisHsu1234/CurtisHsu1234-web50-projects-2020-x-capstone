import React from 'react';
import Cookies from 'js-cookie';
import { w3cwebsocket as W3CWebSocket } from "websocket";
import './content.css';






class Content extends React.Component {      

    constructor(props) {
        super(props);
        this.state = {
            me: {}, 
            array: [],                   
        };   

        this.myRef = React.createRef();
      
    }

    componentWillMount() {
        let num = localStorage.getItem(window.location.href);
        fetch(`http://127.0.0.1:8000/api/${num}/${Cookies.get('your_user_id')}`)
        .then(response => response.json())
        .then(messages => {
            console.log(messages);

            this.setState({ messages: messages });

            let array = [];
            for (let i = 0; i < messages.length; i++) {
                array.push(messages[i]);
                
                // let copy = this.state.me;
                // copy[messages[i].timestamp] = String(messages[i].timestamp);
                // this.setState({ me: copy });
            }         
            
            this.setState({ array: array});

            const list = array.map((message) => 
                // <div key={message.timestamp} style={{marginTop: "20px"}}>
                //<div style={{fontSize: "13px", marginTop: '100px'}}

                <div style={{marginTop: "20px"}}>
                    <div style={{fontSize: "13px"}} id={localStorage.getItem(message.sender.user_id)}> {message.timestamp} </div>
                    <div className={localStorage.getItem(message.sender.user_id)}  style={{display: 'block'}} key={message.timestamp}>                                    
                        {message.content}</div>
                    
                    <div style={{fontSize: "11px"}} id={localStorage.getItem(message.sender.user_id)}>by {message.sender.email} </div>

                </div>   
               
            );



            this.setState({list: list});
                        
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
    
                const jso = {"content":dataFromServer.message, "sender": {"user_id": dataFromServer.user_id, "email": dataFromServer.email},
                        "timestamp":dataFromServer.timestamp,
                    };
                let tem = this.state.array;
                tem.push(jso);
                this.setState({array: tem});


                const list = this.state.array.map((message) =>                
                
                    <div style={{marginTop: "20px"}}>
                        <div style={{fontSize: "13px"}} id={localStorage.getItem(message.sender.user_id)}> {message.timestamp} </div>
                        
                        <div className={localStorage.getItem(message.sender.user_id)}  style={{display: 'block'}} key={message.timestamp}>                                    
                            {message.content}</div>
                        
                        <div style={{fontSize: "11px"}} id={localStorage.getItem(message.sender.user_id)}>by {message.sender.email} </div>
                    </div>  
                                    
                );

                this.setState({list: list});

                
           
             




                console.log('got reply (data from server)! ', dataFromServer);                      
            }
    
            chatsocket.onclose = (event) => {
                console.error('Chat socket closed unexpectedly');
            };

            
        });
    }      

    componentDidMount() {                                                                                                 
    }

    scrollToBottom = () => {
        this.myRef.current.scrollIntoView({ behavior: "smooth" });
    }
    
    componentDidUpdate() {
        this.scrollToBottom();
    }


    render() { 
        return (
            

            <div style={{}}>                    
                                                 
                {this.state.list}                

                <div
                    ref={this.myRef}>   
                </div>
            </div>
        );
    }
}

export default Content;