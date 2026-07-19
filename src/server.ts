import fastify from "fastify";
import cors from "@fastify/cors"

const server = fastify({logger: true});

server.register(cors, {
     origin: "*"
})

const teams = [
    { id: 1, name: "Red Bull Racing", base: "Milton Keynes, United Kingdom"},
    { id: 2, name: "Ferrari", base: "Maranello, Italy"},
    { id: 3, name: "McLaren", base: "Woking, United Kingdom"},
    { id: 4, name: "Mercedes", base: "Brackley, United Kingdom"},
    { id: 5, name: "Aston Martin", base: "Silverstone, United Kingdom"},
    { id: 6, name: "Alpine", base: "Enstone, United Kingdom"},
    { id: 7, name: "Haas", base: "Kannapolis, United States"},
    { id: 8, name: "Williams", base: "Grove, United Kingdom"},
    { id: 9, name: "Audi", base: "Hinwil, Switzerland"},
    { id: 10, name: "Racing Bulls", base: "Faenza, Italy"},
];

const drivers = [
    { id: 1, name: "Max Verstappen", team: "Red Bull Racing" },
    { id: 2, name: "Lewis Hamilton", team: "Ferrari" },
    { id: 3, name: "Lando Norris", team: "McLaren" },
    { id: 4, name: "Charles Leclerc", team: "Ferrari" },
    { id: 5, name: "George Russell", team: "Mercedes" },
    { id: 6, name: "Kimi Antonelli", team: "Mercedes" },
    { id: 7, name: "Oscar Piastri", team: "McLaren" },
    { id: 8, name: "Fernando Alonso", team: "Aston Martin" },
    { id: 9, name: "Pierre Gasly", team: "Alpine" },
    { id: 10, name: "Gabriel Bortoleto", team: "Audi" },
]

server.get("/teams", async(request, response) => {
    response.type("application/json").code(200);
    return teams
});

server.get("/drivers", async(request, response) => {
    response.type("application/json").code(200);
    return [ drivers ]
});

interface DriveParams{
    id:string
} 

server.get <{Params: DriveParams}>
    ("/drivers/:id", async (request, response)=>{
    const id = parseInt(request.params.id);
    const driver = drivers.find( d => d.id === id );

    if (!driver) {
    response.type("application/json").code(404);
    return { message:"Driver Not Found"};
    } else {
    response.type("application/json").code(200);
    return { driver };
    }
});

server.get <{Params: DriveParams}>
    ("/teams/:id", async (request, response)=>{
    const id = parseInt(request.params.id);
    const team = teams.find( t => t.id === id );

    if (!team) {
    response.type("application/json").code(404);
    return { message:"Team Not Found"};
    } else {
    response.type("application/json").code(200);
    return { team };
    }
});

const start = async () => {
    try {
        const port = parseInt(process.env.PORT || "3333");
        await server.listen({ port, host: "0.0.0.0" });
        console.log("Server init");
    } catch (err) {
        server.log.error(err);
        process.exit(1);
    }
};

start();