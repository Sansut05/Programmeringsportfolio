let table           // Her gemmer vi den rå CSV fil fra p5's loadTable
let data = []       // Her gemmer vi vores rensede data 



let sets 
let normalizedTrainingSet
let minMaxValues = []
let Trainfile = './assets/train2.csv'




let featV = [
    'Type 1',
    'Type 2',
    'HP',
    'Attack',
    'Defense',
    'Sp. Atk',
    'Sp. Def',
    'Speed',
    'Legendary'
]
//var colY = "bill_depth_mm"      // Y-aksen: Variabel 2 (input)

//First_pokemon_id,Second_pokemon_id,Type 1_first,Type 2_first,HP_first,Attack_first,Defense_first,Sp. Atk_first,Sp. Def_first,Speed_first,Generation_first,Legendary_first,height_first,weight_first,base_experience_first,Type 1_second,Type 2_second,HP_second,Attack_second,Defense_second,Sp. Atk_second,Sp. Def_second,Speed_second,Generation_second,Legendary_second,height_second,weight_second,base_experience_second
//var colLabel = "Winner" // Facit: Hvilken gruppe hører man til?




function preload() {
    // Indlæs data fil før programmet starter
    table = loadTable(Trainfile, 'csv', 'header')
    
    console.log(table);
    console.log(featV);
}




function cleanData(){ 
    let rows = table.rows
    data = rows.map(row => {
        let inputFirst = featV.map(feature =>{
            return Number(row.get(feature + '_first'));
        });
        
        let inputSecond = featV.map(feature =>{
            return Number(row.get(feature + '_second'));
        });
        //var colX = "First_pokemon_id"     // X-aksen: Variabel 1 (input)
        
        // featV = Number()
        let targetV = Number(row.get("Winner"));
        
        let pokemon1 = Number(row.get("First_pokemon_id"));
        // let pokemon2 = Number(row.get(" Second_pokemon_id")) 
        if( pokemon1 === targetV){
            targetV = 1
            console.log("one winn")
            //console.log(targetV,"værdi")
            select('#Winner').html("win")
            
        }else{
            targetV = 0
            console.log("to win")
            //console.log(targetV,"værdi")
            select('#Winner').html("los")
        }
        
        if(inputFirst.every(feature =>!isNaN(feature)) && inputSecond.every(feature=> !isNaN(feature)) && !isNaN(targetV))
            {
                
                return { inputFirst, inputSecond, targetV };
            }
            
        }).filter(p => p);
        console.log("Antal rækker:", data.length);
        console.log("Første Pokémon:", data[0].inputFirst);
        console.log("Anden Pokémon:", data[0].inputSecond);
        console.log("Winner:", data[0].targetV);
        console.log(data[1]);
        
        //var ba = Object.keys(targetV)
        //var Winner = ba
        
        select('#Winner').html()
    }
    
    function shuffleData(){
        data = shuffle(data)
        console.log("Data shuffled:", data.length); 
        return data;
    }
    function splitData(data){
        let TrainingSet = data.slice(0,data.length*0.7);
        
        let ValidationSet = data.slice(data.length *0.7, data.length * 0.9);
        
        
        let TestSet = data.slice(data.length * 0.9);
        
        
        //const ValidatnonSet = data
        //const TestSet = data
        return{TrainingSet,ValidationSet,TestSet}
        
    }
    

   
    
function normalize(value, min, max) {
    return (value - min) / (max - min);
}

function normalizeData(TrainingSet,ValidationSet,TestSet){
console.log("Modtaget TrainingSet:", TrainingSet);
    for (let i = 2; i <= 7; i++) {

    let values = TrainingSet.flatMap(p => [
        p.inputFirst[i],
        p.inputSecond[i]
    ]);

    let min = Math.min(...values);
    let max = Math.max(...values);

    minMaxValues[i] = {min, max};

    [TrainingSet,ValidationSet,TestSet].forEach(set => {
        set.forEach(p =>{

            p.inputFirst[i] = normalize(p.inputFirst[i], min, max);
            p.inputSecond[i] = normalize(p.inputSecond[i], min, max);
        })
    })

    console.log("Feature:", featV[i]);
    console.log("Min:", min);
    console.log("Max:", max);
}
    return TrainingSet;
    
     // min og max ud



}