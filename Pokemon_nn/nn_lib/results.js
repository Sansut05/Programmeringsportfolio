function evaluateNetwork (set,nn){

    let correct = 0;
    let incorrect = 0;

    for(let i = 0; i < set.length; i++){
        let sample = set[i];
        let inputs = sample.inputFirst.concat(sample.inputSecond);
        let output = nn.feedforward(inputs);

        let prediction

        if(output[0] >= 0.5){
            prediction = 1;
        }else{
            prediction = 0;
        }

        if(prediction == sample.targetV){
            correct++;
        }else{
            incorrect++;
        }
    }

    let accuracy = correct / set.length * 100;
    
    return{
        correct:correct,
        incorrect:incorrect,
        accuracy: accuracy
    };

}

function saveResults(epoch, trainingAccuracy,validationAccuracy){
    results.push({
        epoch,
        trainingAccuracy,
        validationAccuracy
    });
}


function downloadData(){
    let = saveData = {
        results,
        hyperparameters,
        startWeights,

        finalWeights: {
             weights_ih: nn.weights_ih.data,
            weights_ho: nn.weights_ho.data,
            bias_h: nn.bias_h.data,
            bias_o: nn.bias_o.data  
        }
    };

    let file = new Blob([JSON.stringify(saveData,null,2)],{type:  "application/json"});

    let link = document.createElement("a");

    link.href = URL.createObjectURL(file);
    link.download = "pokemon_results.json";
    link.click();
}