var currentPage = 'page1'

let training_data =[
{
   inputs: [0,1],
   targets: [1]
   
},

{
   inputs: [1,0],
   targets: [1]
   
},
{
   inputs: [0,0],
   targets: [0]
   
},
{
   inputs: [1,1],
   targets: [0]
   
}

];




function  setup() {
   
   
   cleanData()
   shuffleData()
   sets = splitData(data);
       console.log("Sets:", sets);
    console.log("TrainingSet:", sets.TrainingSet);
   normalizedTrainingSet = normalizeData(sets.TrainingSet, sets.ValidationSet, sets.TestSet)
    console.log("TrainingSet:", sets.TrainingSet.length);
    console.log("v:", sets.ValidationSet.length);
    console.log("Test:", sets.TestSet.length);
   //splitData()
   //normalizeData()
       console.log(
        "Samlet antal:",
        sets.TrainingSet.length +
        sets.ValidationSet.length +
        sets.TestSet.length
    );
   let nn = new NeuralNetwork(2,2, 1);

   for (let i=0; i<50000;i++) {
   let data = random(training_data)
      nn.train(data.inputs, data.targets);
     }
   

  console.log(nn.feedforward ([1,0]));
  console.log(nn.feedforward ([0,1]));
  console.log(nn.feedforward ([0,0]));
  console.log(nn.feedforward ([1,1]));
 
  //let inputs = [1,0];
   //let targets = [1,0];
  // let output = nn.feedforward(input);
  //console.log(output);
   
}

/*function draw(){
   
}*/
/* a.randomize();
let b = a.transpose();
console.table(a.matrix);
console.table(b.matrix);*/
/*let b = new Matrix(3,2);
b.randomize();
let c = a.multiply(b);
console.table(c.matrix);*/
//brain = new NeuralnNetwork(3, 3,1);

/* let a = new Matrix(2,3);
a.randomize();
a.print();

function doubleIt(x, i, j){
   if(i > 0){

      return x * 2;
   }else{
      return x;
   }
}

a.map(doubleIt);
a.print();*/