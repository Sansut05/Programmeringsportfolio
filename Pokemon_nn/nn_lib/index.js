var currentPage = 'page1'
let nn;
let results = [];
let hyperparameters;
let startWeights;
let input_nodes = 18
let hidden_nodes = 2
let output_nodes = 1

/*let training_data =[
{
   TrainingSet(data)
}
];*/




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
   
   nn = new NeuralNetwork(input_nodes,hidden_nodes,output_nodes);
   console.log("Weights IH:", nn.weights_ih);
   console.log("Weights HO:", nn.weights_ho);
   console.log("Bias H:", nn.bias_h);
   console.log("Bias O:", nn.bias_o);

   startWeights = {
      weights_ih: nn.weights_ih.data.map(row => [...row]),
      weights_ho: nn.weights_ho.data.map(row => [...row]),
      bias_h: nn.bias_h.data.map(row => [...row]),
      bias_o: nn.bias_o.data.map(row => [...row])
   }

   let epochs = 10;
   hyperparameters = {
       input_nodes,
       hidden_nodes,
       output_nodes,
      learningRate: nn.learning_rate,
      epochs,
      featV,
      minMaxValues
   };

   for (let epoch = 1; epoch <= epochs; epoch++){
      for(let sample of normalizedTrainingSet){
         let inputs = sample.inputFirst.concat(sample.inputSecond);

         nn.train(inputs, [sample.targetV]);
         
         
         
      }
      
      let training = evaluateNetwork(normalizedTrainingSet,nn)
      let validation = evaluateNetwork(sets.ValidationSet,nn)
      
      saveResults(epoch, training.accuracy,validation.accuracy)
      console.log("Epoch",epoch)
      console.log("Training accuracy:", training.accuracy);
      console.log("Validation accuracy:", validation.accuracy);
      
   }

   // Test efter træning
   let sample = normalizedTrainingSet[0];
   let inputs = sample.inputFirst.concat(sample.inputSecond);

   
      console.log("Input:", inputs);
      console.log("Target:", sample.targetV);
      console.log("Prediction:", nn.feedforward(inputs));


   /*for (let i=0; i<50000;i++) {
      let data = random(training_data)
      nn.train(data.inputs, data.targets);
   }*/
   
   
   //console.log(nn.feedforward ([1,0]));
   //console.log(nn.feedforward ([0,1]));
   //console.log(nn.feedforward ([0,0]));
   //console.log(nn.feedforward ([1,1]));
   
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
/*inputs: [0,1],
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
*/  