function sigmoid(x){
    return 1 / (1 + Math.exp(-x));
}

function dsigmoid(y){
   // return sigmoid(x) * (1- sigmoid(x));
   return y * (1-y);
}

class  NeuralNetwork{
constructor(input_nodes, hidden_nodes, output_nodes){
this.input_nodes = input_nodes;
this.hidden_nodes = hidden_nodes
this.output_nodes = output_nodes;

this.weights_ih = new Matrix(this.hidden_nodes, this.input_nodes);
this.weights_ho = new Matrix(this.output_nodes, this.hidden_nodes);
this.weights_ih.randomize();
this.weights_ho.randomize();



this.bias_h = new Matrix(this.hidden_nodes, 1);
this.bias_o = new Matrix(this.output_nodes, 1);
this.bias_h.randomize();
this.bias_o.randomize();
this.learning_rate =0.1;
    }

    feedforward(input_array){

        // generating the Hidden Outputs
        let inputs = Matrix.fromArray(input_array);
        let hidden = Matrix.multiply(this.weights_ih, inputs);
        hidden.add(this.bias_h);
        //activation function!
        hidden.map(sigmoid);

        // generating the output output!
        let output = Matrix.multiply(this.weights_ho, hidden);
        output.add(this.bias_o);
        output.map(sigmoid);


        // sending back to the caller!
        return output.toArray();


        //lots of matrix math

    }
    train(input_array, target_array){
           // generating the Hidden Outputs
        let inputs = Matrix.fromArray(input_array);
        let hidden = Matrix.multiply(this.weights_ih, inputs);
        hidden.add(this.bias_h);
        //activation function!
        hidden.map(sigmoid);

        // generating the output output!
        let outputs = Matrix.multiply(this.weights_ho, hidden);
        outputs.add(this.bias_o);
        outputs.map(sigmoid);

        // Convert array to matrix object
        let targets = Matrix.fromArray(target_array);
       
        //console.log("TARGETS:", targets.rows, targets.cols);
        //console.log("OUTPUTS:", outputs.rows, outputs.cols);
        // calculate the error
        // ERROR = TARGETS - OUTPUTS

        let output_errors = Matrix.subtract(targets, outputs);

        //let gradient = outputs * (1- outputs);

        let gradients = Matrix.map(outputs,dsigmoid);
        gradients.multiply(output_errors);
        gradients.multiply(this.learning_rate);

        let hidden_T = Matrix.transpose(hidden);
        let weight_ho_deltas = Matrix.multiply(gradients, hidden_T);

        //console.log("Weights before update:");
        //this.weights_ho.print();


        //calculate the hidden layer errors
        let who_t = Matrix.transpose(this.weights_ho);
        let hidden_errors = Matrix.multiply(who_t, output_errors);
        
        //adjust the weights by deltas
        this.weights_ho.add(weight_ho_deltas);
        //adjust the bias by iyd deltas (which is just the gradient)
        this.bias_o.add(gradients); //opdaterer bias
        //console.log("Weights after update:");
        //this.weights_ho.print();

        //calculate  hidden gradient
        let hidden_gradient = Matrix.map(hidden, dsigmoid);
        hidden_gradient.multiply(hidden_errors)
        hidden_gradient.multiply(this.learning_rate)

        // Calcuate input-> hidden deltas
        let inputs_T = Matrix.transpose(inputs);
        let weight_ih_deltas = Matrix.multiply(hidden_gradient, inputs_T);

        //console.log("Input weights before update:");
        //this.weights_ih.print();
        
        //adjust the weights by deltas
        this.weights_ih.add(weight_ih_deltas);
        //adjust the bias by iyd deltas (which is just the gradient)
        this.bias_h.add(hidden_gradient); //opdaterer bias

        //console.log("Input weights after update:");
        //this.weights_ih.print();

        /*outputs.print();
        targets.print();
        error.print();*/
    }
}