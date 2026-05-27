const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));

function sim(totalDots){
    let dotsCircle=0;
    const dots = [];

    for(let i=0; i<totalDots;i++)
    {
        const x= Math.random();
        const y= Math.random();
//Pithagoras to check wether is inside or not
        const insideCircle = (x*x+y*y)<=1;

        if(insideCircle){
            dotsCircle++;
        }
        dots.push({x,y,inside:insideCircle});
    }
//Stimated Pi value
    const estimatedPi = 4*(dotsCircle/totalDots);
    return{estimatedPi, dots};
}

app.get('/api/pi', (req, res)=>{
    const totalDots=parseInt(req.query.dots)||1000;
    const data =sim(totalDots);

    res.json(data);
});

app.listen(port, ()=>{
    console.log(`Server running in http://localhost:${port}`);
});