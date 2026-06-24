const jugadores = [
  { nombre: "Aragorn", pais: "CL", puntajes: [120, 90, 150] },
  { nombre: "Legolas", pais: "AR", puntajes: [200, 180, 220] },
  { nombre: "Gimli",   pais: "CL", puntajes: [80, 60, 100] },
  { nombre: "Gandalf", pais: "PE", puntajes: [300, 250, 290] },
];

const puntajeTotal = (jugador) => {
    return jugador.puntajes.reduce((acumulador, puntaje) => acumulador + puntaje, 0);
};

const promedio = (jugador) => {
    return puntajeTotal(jugador) / jugador.puntajes.length;
};

console.log(
    `${jugadores[0].nombre}: total ${puntajeTotal(jugadores[0])}, promedio ${promedio(jugadores[0])}`
);

console.log(
    `${jugadores[3].nombre}: total ${puntajeTotal(jugadores[3])}, promedio ${promedio(jugadores[3])}`
);


const crearResumen = (jugador) => ({
    nombre: jugador.nombre,
    total: puntajeTotal(jugador),
    promedio: promedio(jugador)
});

console.log(crearResumen(jugadores[3]));


const paraCadaJugador = (accion) => {
    for (let i = 0; i < jugadores.length; i++) {
        accion(jugadores[i]);
    }
};

paraCadaJugador(jugador => {
    console.log(jugador.nombre);
});

paraCadaJugador(jugador => {
    console.log(`${jugador.nombre} - ${jugador.pais}`);
});


const contarJugadoresQue = (condicion) => {
    let contador = 0;

    for (let i = 0; i < jugadores.length; i++) {
        if (condicion(jugadores[i])) {
            contador++;
        }
    }

    return contador;
};

console.log(
    "Con 400+ puntos:",
    contarJugadoresQue(jugador => puntajeTotal(jugador) >= 400)
);

console.log(
    "Del país CL:",
    contarJugadoresQue(jugador => jugador.pais === "CL")
);


const clasificar = (jugador, minimo = 400) => {
    if (puntajeTotal(jugador) >= minimo) {
        return "Clasificado";
    }

    return "Eliminado";
};

console.log("Aragorn:", clasificar(jugadores[0]));
console.log("Gandalf:", clasificar(jugadores[3]));
console.log("Aragorn (mínimo 300):", clasificar(jugadores[0], 300));


const medalla = (total) => {
    if (total >= 800) return "🥇 Oro";
    if (total >= 500) return "🥈 Plata";
    if (total >= 300) return "🥉 Bronce";
    return "Sin medalla";
};

paraCadaJugador(jugador => {
    const total = puntajeTotal(jugador);

    console.log(
        `${jugador.nombre} (${total}): ${medalla(total)}`
    );
});


const reporteTorneo = () => {
    console.log("===== TORNEO GAMER 2026 =====\n");

    console.log("-- JUGADORES --");

    paraCadaJugador(jugador => {
        const total = puntajeTotal(jugador);
        const prom = promedio(jugador);

        console.log(
            `${jugador.nombre}: ${total} pts (prom ${prom}) → ${medalla(total)} → ${clasificar(jugador)}`
        );
    });

    console.log("\n-- ESTADÍSTICAS --");

    console.log(
        `Clasificados a la final: ${contarJugadoresQue(jugador => clasificar(jugador) === "Clasificado")}`
    );

    console.log(
        `Jugadores de CL: ${contarJugadoresQue(jugador => jugador.pais === "CL")}`
    );
};

reporteTorneo();