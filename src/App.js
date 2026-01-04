//import './App.css';
import React from 'react';
import { BrowserRouter, Route, Switch, Link } from 'react-router-dom';

import room from './components/room';
import Content from './components/content';
//import Cookies from 'universal-cookie';
import Cookies from 'js-cookie';

const pagenotfound = () => (<div>404</div>)



class li extends React.Component{  
    constructor(props) {
        super(props);
        this.state = {
            list: [],
            user_profile: {},
            your_email: Cookies.get('your_email')      
        };

        this.fet = this.fet.bind(this);
        this.myRef = React.createRef();
              
    }


    componentWillMount() {
        
        
    }
    

    componentDidMount() {
        if (Cookies.get('your_user_id') === undefined) {
            this.myRef.current.click(); 
        }
        this.fet();
    }

    go(event) {
        //<Link to="/login" >Click to login</Link>;
        localStorage.setItem(window.location.href+ `${event.target.name}`, event.target.name);
        localStorage.setItem(window.location.href+ `${event.target.name}`+'/'+`${Cookies.get('your_user_id')}`, event.target.name);
        localStorage.setItem(Cookies.get('your_user_id'), 'a');
        localStorage.setItem(event.target.name, 'b');
        //event.preventDefault();
    }

    // button(props) {
    //     return <Link to="1" className="btn btn-outline-primary" name="" style={{marginTop: "10px"}} onClick={this.go}>chat</Link>;
    // }

    
    fet() {   
        // const cookies = new Cookies();
        // cookies.set('your_user_id', 1, { path: '/' });

        const id = Cookies.get('your_user_id')
        
        fetch(`http://127.0.0.1:8000/list/${id}`)
        .then(response => response.json())
        .then(users => {
            console.log(users);
            // console.log(users[0].email);
            
            let array = []
            for (let i = 0; i < users.length; i++) {
                array.push(users[i].email);

                let copy = this.state.user_profile;
                copy[users[i].email] = String(users[i].user_id);
                this.setState({ user_profile: copy });

                //this.state.user_profile[users[i].email] = String(users[i].user_id);
                
            }


           //const button = <Link to="1" className="btn btn-outline-primary" name="" style={{marginTop: "10px"}} onClick={this.go}>chat</Link>;
            //const yy ="1";
        
            const list = array.map((user_email) =>     
                <div key={user_email} style={{marginTop: "20px"}}>
                    <li key={0} style={{display: "block"}}>{user_email}</li> 
                    <Link key={user_email} to={this.state.user_profile[user_email]} className="btn btn-outline-primary" 
                        name={this.state.user_profile[user_email]} style={{marginTop: "10px"}} onClick={this.go}>chat</Link>
                </div>
            );
            
            // const list2 = []
            // for (let i = 0; i < list.length; ++i) {
            //     list2.push(list[i]);
            //     list2.push(button);
            // }

            this.setState({list: list});
        });

        console.log(this.state.list)

        return this.state.list;
    }
    

    


    render() {
        return (
            <div>
                <div style={{ marginTop: '15px'}}>
                    <h3 style={{display: "inline", marginLeft:'13px'}}>{this.state.your_email}</h3>
                    <a href="http://127.0.0.1:8000/login" ref={this.myRef} style={{display: "none"}}>Log in</a>
                    <a href="http://127.0.0.1:8000/logout" className="btn btn-outline-success" style={{fontSize: "12px", marginLeft: '20px'}}>Log Out</a>
                </div>
                <hr/>
                <ul style={{ marginTop: '30px'}}>{this.state.list}</ul>                          
            </div>   
        );
    }
}



class App extends React.Component{    
    
    render() {
        return (

            <div>          
                <BrowserRouter>
                    <div>              
                    <Switch>     
                        <Route path="/" component={li} exact/>                
                        <Route exact path="/:id(\d+)" component={room} />                   
                        <Route path="/:one(\d+)/:your_id(\d+)" component={Content} exact/>              
                        <Route component={pagenotfound}/>
                    </Switch>
                    </div>
                </BrowserRouter>            
            </div>
   
        );
    }
}




export default App;











// class App extends React.Component{    
//     constructor(props) {
//         super(props);
//         this.state = {value: ''};

//         this.handleChange = this.handleChange.bind(this);
//         this.handleSubmit = this.handleSubmit.bind(this);
//     }

//     handleSubmit(event) {

//         if (this.state.value !== '') {
//             const data = {content: this.state.value};
//             let num = localStorage.getItem('lastname');

//             console.log(num);
//             num = 1;

//             fetch(`http://127.0.0.1:8000/api/${num}`, {
//                     method: 'POST',
//                     headers: {
//                         'Content-Type': 'application/json',
//                     },
//                     body: JSON.stringify(data),
//                 }                        
//             )
//             .then(response => response.json())
//             .then(data => {
//                 console.log(data);
//             })

//             this.setState({value: ''});
//         }

//         event.preventDefault();
//     }

//     handleChange(event) {
//         this.setState({value: event.target.value});
//     }


//     render() {
//         return (
            
//             <div className="messenger_div">
//                 <div className="iframe_div">
//                     <iframe src="http://127.0.0.1:3500/"></iframe>
//                 </div>

//                 <div className="input_div">
//                     <form onSubmit={this.handleSubmit}>                                               
//                         <input type="text" className="message_text_input" value={this.state.value} onChange={this.handleChange} autoFocus/>                           
//                     </form>
//                 </div>
//             </div>
//         );
//     }
// }




// export default App;






// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
