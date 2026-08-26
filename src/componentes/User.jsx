import "./UserCard.css"

function UserCard(props){
    return(
        <div className="Card">
            <div className="ImgCard">
                <img className="foto" src={props.imagem} alt="" />

                <div className="BasicInf">
                    <h1>{props.namefist} {props.namemid}</h1>

                    <p>{props.idade} anos | {props.genero}</p>
                </div>
            </div>

            <hr />

            <div className="CompInf">
                <div className="Inf">
                    <h2>Email:</h2>
                    <p>{props.email}</p>
                </div>

                <div className="Inf">
                    <h2>Telefone:</h2>
                    <p>{props.celular}</p>
                </div>

                <div className="Inf">
                    <h2>Empresa:</h2>
                    <p>{props.empresa}</p>
                </div>

                <div className="Inf">
                    <h2>Cargo:</h2>
                    <p>{props.cargo}</p>
                </div>
                
                <div className="Inf">
                    <h2>Cidade:</h2>
                    <p>{props.cidade} - {props.estado}</p>
                </div>
            </div>
        </div>
    );
}

export default UserCard;