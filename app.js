const baseDeDatosCloud = [
    { nombre: "Amazon EC2", tipo: "IaaS", estado: "Activo", costo: 35.00 },
    { nombre: "Google Drive Enterprise", tipo: "SaaS", estado: "Activo", costo: 12.50 },
    { nombre: "Heroku App Server", tipo: "PaaS", estado: "Inactivo", costo: 0.00 },
    { nombre: "Azure Virtual Machines", tipo: "IaaS", estado: "Activo", costo: 40.00 }
];

const cargarServicios=()=>{
    const contenedor=document.getElementById("contenedor-servicios")
    contenedor.innerHTML=""

		baseDeDatosCloud.forEach((servicio)=>{
        if(servicio.estado=="Activo"){
            contenedor.innerHTML+="<div class='card activo'>"+servicio.nombre+"</p></div>"
			contenedor.innerHTML="<div class='card activo'><h3>"'${servicio.nombre}'"</h3><\n><p>'${servicio.tipo}'</n> <p></div>"
        }
		else{	
			contenedor.innerHTML+="<div class='card inactivo'>"+servicio.nombre+"</p></div>"
		}
    })

    

    
}	