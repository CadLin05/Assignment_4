import http from 'http';
import data from './Highscores.mjs';

const createServerCallback = (request, response) => {
    response.writeHead(200, {'content-type': 'text/json;charset=utf-8'} )
    const url = new URL(request.url, "http://localhost:3000");

    const username = url.searchParams.get("username");
    const highscore = url.searchParams.get("highscore");
    //parameter existence handling 
    //parameters exist
    
    if (username !== null && highscore !== null){
        data.add_update(username, highscore);
        response.end(JSON.stringify(data.all_score()));
    }
    //parameters do not exist
    else if(username == null && highscore == null || username !== null && highscore == null ||username == null && highscore !== null){
        const top_score = data.top_score();
        response.end(JSON.stringify(top_score));
    }
    /*
    console.log(username);
    console.log(highscore);

    console.log(`Username: ${username} highscore: ${highscore}`);
    response.end(JSON.stringify({username, highscore}));
    */
};

const server = http.createServer(createServerCallback);

const callback = () => (console.log('server started'));

server.listen(3000, callback)


