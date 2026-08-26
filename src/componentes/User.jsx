function UserCard(props){
    return(
        <div className="Card">
            <img className="foto" src={props.imagem} alt="" />

            <h1 className="nameComp">{props.namefist} {props.namemid}</h1>

            <p className="userScord">{props.idade} anos | {props.genero}</p>
            <hr />
            <div className="basicInf">
                <h2>Email:<span className="campEmail"> {props.email}</span></h2>

                <h2>Telefone:<span className="campCelular"> {props.celular}</span></h2>

                <h2>Empresa:<span className="campEmpresa"> {props.empresa}</span></h2>

                <h2>Cargo:<span className="campCargo"> {props.cargo}</span></h2>

                <h2>Cidade:<span className="campCidade"> {props.cidade} - {props.estado}</span></h2>
            </div>
        </div>
    );
}

export default UserCard;