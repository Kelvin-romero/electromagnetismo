var inicio = document.getElementById("inicio");
function clases(){
	var formato_clases = "<h4>Clases</h4>";
	for(var n = 1; n <= datos_clases["total"]; n++){
		var i = n-1;
		var clase_plantilla = '<div class="archivo"><img class="u-pull-left libro" src="'+imagenes["cuaderno"]+'"><p>Clase '+String(n)+'</p><a href="'+datos_clases["links_ver"][i]+'"><img class="u-pull-right ver" src="'+imagenes["ver"]+'"></a><a href="'+datos_clases["links_descargar"][i]+'"><img class="u-pull-right descargar" src="'+imagenes["descargar"]+'"></a><br></div>'
  		formato_clases = formato_clases + clase_plantilla;
	}
	inicio.innerHTML = formato_clases;
}

function libros(){
	var formato_libros = "<h4>Libros</h4>";
	for(var i = 0; i < datos_libros["libros"].length; i++){
		var libro_plantilla = '<div class="archivo"><img class="u-pull-left libro" src="'+imagenes["libro"]+'"><p>'+datos_libros["libros"][i]["titulo"]+'</p><a href="'+datos_libros["libros"][i]["ver"]+'"><img class="u-pull-right ver" src="'+imagenes["ver"]+'"></a><a href="'+datos_libros["libros"][i]["descargar"]+'"><img class="u-pull-right descargar" src="'+imagenes["descargar"]+'"></a><br></div>'
  		formato_libros = formato_libros + libro_plantilla;
	}
	inicio.innerHTML = formato_libros;
}
function examenes(){
	const parciales_I = datos_examenes["parciales"][0]["archivos"];
	const parciales_II = datos_examenes["parciales"][1]["archivos"];
	const parciales_III = datos_examenes["parciales"][2]["archivos"];
	var formato_examenes = "<h4>Examenes</h4>";
	//Parciales I
	for(var n = 1; n <= parciales_I.length; n++){
		var i = n-1;
		var examen_plantilla = '<div class="archivo"><img class="u-pull-left libro" src="'+imagenes["examen"]+'"><p>Examen 1.'+String(n)+'</p><a href="'+parciales_I[i]["ver"]+'"><img class="u-pull-right ver" src="'+imagenes["ver"]+'"></a><a href="'+parciales_I[i]["descargar"]+'"><img class="u-pull-right descargar" src="'+imagenes["descargar"]+'"></a><br></div>'
  		formato_examenes = formato_examenes + examen_plantilla;
	}
	//Parciales II
	for(var n = 1; n <= parciales_II.length; n++){
		var i = n-1;
		var examen_plantilla = '<div class="archivo"><img class="u-pull-left libro" src="'+imagenes["examen"]+'"><p>Examen 2.'+String(n)+'</p><a href="'+parciales_II[i]["ver"]+'"><img class="u-pull-right ver" src="'+imagenes["ver"]+'"></a><a href="'+parciales_II[i]["descargar"]+'"><img class="u-pull-right descargar" src="'+imagenes["descargar"]+'"></a><br></div>'
  		formato_examenes = formato_examenes + examen_plantilla;
	}
	//Parciales III
	for(var n = 1; n <= parciales_III.length; n++){
		var i = n-1;
		var examen_plantilla = '<div class="archivo"><img class="u-pull-left libro" src="'+imagenes["examen"]+'"><p>Examen 3.'+String(n)+'</p><a href="'+parciales_III[i]["ver"]+'"><img class="u-pull-right ver" src="'+imagenes["ver"]+'"></a><a href="'+parciales_III[i]["descargar"]+'"><img class="u-pull-right descargar" src="'+imagenes["descargar"]+'"></a><br></div>'
  		formato_examenes = formato_examenes + examen_plantilla;
	}
	inicio.innerHTML = formato_examenes;
}

function temas(){
	const formato_temas = `
      <h4>Temas</h4>
      <details>
      <summary>📘 UNIDAD I: Fundamentos de carga eléctrica y campo eléctrico</summary>
      <ul>
      <li>Carga Eléctrica, propiedades</li>
      <li>Campo Eléctrico</li>
      <li>Conductores, aisladores, semiconductores, superconductores</li>
      <li>Carga puntual</li>
      <li>Ley de Coulomb</li>
      <li>Interacción entre cargas, fuerza eléctrica</li>
      <li>Distribuciones discretas y continuas de cargas</li>
      <li>Movimiento de cargas en regiones de Campo Eléctrico Uniforme</li>
      </ul>
      </details>

      <details>
      <summary>📘 UNIDAD II: Ley de Gauss y distribuciones simétricas</summary>
      <ul>
      <li>Ley de Gauss</li>
      <li>Flujo eléctrico</li>
      <li>Campo Eléctrico debido a distribuciones de carga simétricas: carga puntual, línea infinita, plano infinito, esfera cargada, etc.</li>
      </ul>
      </details>

      <details>
      <summary>📘 UNIDAD III: Potencial eléctrico</summary>
      <ul>
      <li>Potencial Eléctrico</li>
      <li>Energía potencial, diferencia de potencial eléctrico y potencial eléctrico</li>
      <li>Estudio de los casos de los sistemas: carga puntual, distribución discreta y continua de carga</li>
      <li>Calculo del Campo eléctrico a partir de la función potencial eléctrico</li>
      </ul>
      </details>

      <details>
      <summary>📘 UNIDAD IV: Capacidad eléctrica y condensadores</summary>
      <ul>
      <li>Capacidad Eléctrica</li>
      <li>Condensadores</li>
      <li>Calculo de capacidad para las distintas configuraciones y combinaciones</li>
      <li>Condensadores con dieléctrico</li>
      <li>Energía potencial eléctrica en un condensador y densidad de energía</li>
      </ul>
      </details>

      <details>
      <summary>📘 UNIDAD V: Corriente, resistencia y circuitos</summary>
      <ul>
      <li>Corriente y Resistencia</li>
      <li>Portadores de Carga</li>
      <li>Densidad de Corriente</li>
      <li>Resistencia y resistividad</li>
      <li>Ley de Ohm</li>
      <li>Temperatura y Resistencia: Superconductores</li>
      <li>Circuitos Eléctricos</li>
      <li>Fuerza Electromotriz</li>
      <li>Efecto Joule</li>
      <li>Reglas de Kirchhoff</li>
      <li>Resistencias en serie y paralelo</li>
      <li>Circuitos RC</li>
      <li>Voltímetro y Amperímetro</li>
      </ul>
      </details>

      <details>
      <summary>📘 UNIDAD VI: Campo y fuerza magnética</summary>
      <ul>
      <li>Campo magnético</li>
      <li>Fuerza Magnética</li>
      <li>Ley de Lorentz</li>
      <li>Fuerza magnética sobre conductores</li>
      <li>Efecto Hall</li>
      </ul>
      </details>

      <details>
      <summary>📘 UNIDAD VII: Ley de Ampere - Ley de Biot-Savart</summary>
      <ul>
      <li>Ley de Ampere - Ley de Biot-Savart</li>
      </ul>
      </details>

      <details>
      <summary>📘 UNIDAD VIII: Ley de Faraday</summary>
      <ul>
      <li>Ley de Faraday: FEM inducida, corriente inducida</li>
      <li>Fem de movimiento</li>
      </ul>
      </details>

      <details>
      <summary>📘 UNIDAD IX: Ecuaciones de Maxwell</summary>
      <ul>
      <li>Ecuaciones de Maxwell</li>
      <li>Ley de Ampere-Maxwell</li>
      </ul>
      </details>

      <details>
      <summary>📘 UNIDAD X: Inductancia y circuitos</summary>
      <ul>
      <li>Autoinductancia</li>
      <li>Inductancia mutua</li>
      <li>Circuitos RL y RLC</li>
      </ul>
	  </details>`;
	  inicio.innerHTML = formato_temas;
}
function reproducir_video(x,y){
	var reproductor = document.getElementById("reproductor");
	var video = unidades[x][y];
	reproductor.innerHTML = video;
	window.location.hash = "app";
}
function videos(){
	var formato_videos = "<h4>Videos</h4>"+'<div id="reproductor"></div>';
	for(var x = 0; x < unidades.length; x++){
		var video_plantilla = '<div class="archivo"><img class="u-pull-left libro" src="'+imagenes["video"]+'"><p>Unidad '+String(x+1)+"<br>";
		for(var n = 1; n <= unidades[x].length; n++){
			var i = n-1;
			video_plantilla = video_plantilla + '<span onclick="reproducir_video('+String(x)+','+String(i)+')">Video'+String(n)+'</span> ';
		}
		video_plantilla = video_plantilla + '</p><br></div>';
		formato_videos = formato_videos + video_plantilla;
	}

	inicio.innerHTML = formato_videos;
}
temas();
