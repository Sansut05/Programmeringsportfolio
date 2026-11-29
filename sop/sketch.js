//var brain;

function  setup() {
   let nn = new NeuralnNetwork(2,2, 1);

   let input = [1,0];

   let output = nn.feedforward(input);
   console.log(output);
   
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