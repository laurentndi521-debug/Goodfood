const menuButton=document.getElementById("menu-button");
const nav=document.querySelector("nav");


menuButton.addEventListener('click', ()=>{
  nav.classList.toggle("hidden");
  nav.classList.add("transition-all", "duration-300");
  // nav.
});













// Bar Graphics
const myChart = document.getElementById('myChart');



const ctx= new Chart(myChart, {
    type: 'bar',
    data: {
      labels: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"],
      datasets: [{
        label:'Last 6 days',
        data: [22, 18, 20, 15, 25, 28, 22, 18, 20, 14, 23, 27],
        backgroundColor:'lightblue',
        borderWidth: 1
      }, {
         data: [7, 22, 10, 20, 18, 12, 12, 21, 10, 20, 18, 12],
         label:'Last week',
         backgroundColor:'gray',
         borderWidth: 1
      
      }
    
    ]},
    options: {
      plugins:{
          legend:{
              position:'bottom',
              labels:{
                usePointStyle:true, 
                padding:30,
              }
      }
      
     },
     scales:{

     }
    }
  });




// doughnut Graphics
const myDonut=document.getElementById('donut');
new Chart(myDonut, {
    type: 'doughnut',
    data: {
      labels: ["Afternoon", "Evening", "Morning"],
      datasets: [{
        data: [40, 32, 28],
        backgroundColor: ['darkblue', 'blue', 'lightblue'],
        borderWidth: 1
      }]
    },
    options: {
        plugins:{
          legend:{
              position:'bottom',
              labels:{
                usePointStyle:true, 
                padding:30,
                borderWidth: 10, 
                
                
              
              }
      }
      
     }
    }
  });


// Pies Graphics
const value=92;
const myPies=document.getElementById('progressChart');
  new Chart(myPies, {
    type: 'doughnut',

    data:{
      datasets:[{
        data:[value, value - 100],
        backgroundColor: ['orange', 'white'], 
        color:'orange',
        labels:'85% Food Taste',
        borderWidth: 2
      }]
    }, options:{
        cutout:'95%',
        radius:'60%',
       animation:{
        animateRotate: true,
        duration: 1500
       },
        plugins:[{
      id:'textCenter',
      beforeDraw (chart){
        const {width} = chart;
        const {ctx} = chart;
        ctx.restore();
        ctx.font='bold 24px Arial';
        ctx.fillstyle="#333";
        ctx.textAlign='middle';
        ctx.textBaseline='middle';
        ctx.fillText (value + '%', width/2, chart.metasets[0].data[0].y);
        ctx.save();

      }
    }]
     
    },
   
    
  });



  // Lines Graphics
const myLines=document.getElementById('lines');
new Chart(myLines, {
    type: 'line',
    data: {
      labels: ["01", "02", "03", "04", "05", "06"],
      datasets: [{
        label:'Last 6 days',
        data: [5, 3, 10, 8, 5, 15], 
        backgroundColor:'blue',
        borderColor:'blue',
        borderWidth: 2
      },{
        data: [8, 15, 5, 15, 8, 12], 
        backgroundColor:'gray',
        borderColor:'gray',
        borderWidth: 2,
        label:'Last weeks',
      }]
    },
    options: {
     plugins:{
          legend:{
              position:'bottom',
              labels:{
                usePointStyle:true, 
                padding:30,
              
              }
      }
      
     }
    }
  });


  const centerTextPlugin = {
  id: 'centerText',
  beforeDraw(chart) {
    const { ctx, chartArea } = chart;
    const data = chart.config.data.datasets[0].data[0];
    const label = chart.config.options.label;

    ctx.save();
    ctx.font = 'bold 22px Arial';
    ctx.fillStyle = chart.config.options.color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(data + '%', chartArea.width / 2, chartArea.height / 2 - 10);

    ctx.font = '14px Arial';
    ctx.fillText(label, chartArea.width / 2, chartArea.height / 2 + 15);
    ctx.restore();
  }
};



// Function pour créer des cercles
function createCircle(id, value, color, label, radius) {
  new Chart(document.getElementById(id), {
    type: 'doughnut',
    data: {
      datasets: [{
        data: [value, 100 - value],
        backgroundColor: [color, '#F1F1F1'],
        borderWidth: 0
      }]
    },
    options: {
      cutout: '75%',
      radius: radius,
      animation: { duration: 1500 },
      plugins: {
        legend: { display: false },
        tooltip: { enabled: false }
      },
      label: label,
      color: '#000'
    },
    plugins: [centerTextPlugin]
  });
}


// Initialisation
createCircle('hygiene', 85, '#7B7CF6', 'Hygiene', '60%');
createCircle('food', 85, '#FFA640', 'Food Taste', '80%');
createCircle('packaging', 92, '#35C6E8', 'Packaging', '40%');








