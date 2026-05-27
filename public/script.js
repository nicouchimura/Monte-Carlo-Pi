async function loadSim(){
    const response = await fetch('/api/pi?dots=2000');
    const data = await response.json();

    document.getElementById('output').innerText=`Estimated Value of Pi: ${data.estimatedPi.toFixed(4)}`;

    const innerDots = data.dots.filter(d=>d.inside).map(d=>({x:d.x, y:d.y}));
    const outDots = data.dots.filter(d=>!d.inside).map(d=>({x:d.x, y:d.y}));

    getGraph(innerDots, outDots);
}

function getGraph(innerDots, outDots){
    const ctx = document.getElementById('piChart').getContext('2d');

    new Chart(ctx, {
        type:'scatter',
        data:{
            datasets:[
                {
                    label:'Inside the Circle',
                    data:innerDots,
                    backgroundColor:'rgba(54,162,235,0.6)',
                    pointRadius:3
                },
                {
                    label:'Outside the Circle',
                    data:outDots,
                    backgroundColor:'rgba(255,99,132,0.6)',
                    pointRadius:3
                }
            ]
        },

        options:{
            scales:{
                x:{min:0,max:1},
                y:{min:0,max:1}
            },
            aspectRatio:1
        }
    });
}

loadSim();