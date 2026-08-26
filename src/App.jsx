import { useEffect, useState } from 'react';
import UserCard from './componentes/User';
import './App.css'

function App() {
    const[BD, setBD] = useState([]);

    useEffect(()=>{//0
        fetch("https://dummyjson.com/users?limit=20")//1
        .then((resposta)=>resposta.json())//2
        .then((dados)=>setBD(dados.users))//3
    },[]);
    //0.E o responsavel por decidir quando ser dever fazer a buscar.
    //1.O Softw manda uma requisicao para a Api pedidor acessor ao seus itens.
    //2.O Softw receber a resposta da Api e a conferte para json.
    //3.O Softw pegar o json e filtra apenas os dados dos users.

    return(
        <div className='box'>
            <h1>UserList IFRN</h1>

            <p className='contador'>{BD.length} usuarios</p>

            <div className='caixas'>
                {BD.map((user)=>(
                    <UserCard
                        key={user.id}
                        namefist={user.firstName}
                        namemid={user.maidenName}
                        idade={user.age}
                        genero={user.gender}
                        email={user.email}
                        celular={user.phone}
                        empresa={user.company.name}
                        cargo={user.company.title}
                        cidade={user.address.city}
                        estado={user.address.stateCode}
                        imagem={user.image}
                    />
                ))}
            </div>
        </div>
    );
}

export default App;
