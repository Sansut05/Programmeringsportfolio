//let m = new Matrix(3,2);
class Matrix{
constructor(rows, cols){
    this.rows = rows;
    this.cols = cols;
    this.data = [];
    //console.log(rows, cols)
    this.data = Array(this.rows).fill().map(() => Array(this.cols).fill(0));


    for (let i = 0; i < this.rows; i++){
        this.data[i] = [];
        for (let j = 0; j < this.cols; j++){
            this.data[i][j] = 0;
        }
    }    
}

static fromArray(arr){
    let m = new Matrix(arr.length, 1);
    for(let i = 0; i <arr.length; i++){
        m.data[i][0] = arr[i];
    }
    
    return m;
}

static subtract(a, b){
    
    if(a.rows !== b.rows || a.cols !==b.cols){
       // console.log('Columns and Rows of A must match Columns and Rows of B.');
        return;
    }
    //return a new Matrix a-b
    return new Matrix(a.rows, a.cols)
      .map((_, i, j) => a.data[i][j] - b.data[i][j]);
    
      // gamle før gothub
    /*let result = new Matrix(a.rows, a.cols);
    for (let i = 0; i < result.rows; i++){
        for (let j = 0; j < result.cols; j++){
           result.data[i][j] = a.data[i][j] - b.data[i][j];
        }
   }
   return result;*/
}

toArray(){
    let arr = [];
       for (let i = 0; i < this.rows; i++){
        for (let j = 0; j < this.cols; j++){
           arr.push( this.data[i][j]);
        }
   }
    return arr;
}

randomize (){
   for (let i = 0; i < this.rows; i++){
        for (let j = 0; j < this.cols; j++){
            this.data[i][j] = Math.random() * 2-1;
        }
   }
}
add (n){

    if(n instanceof Matrix){
        for (let i = 0; i < this.rows; i++){
            for (let j = 0; j < this.cols; j++){
                this.data[i][j] += n.data[i][j];
            }
        }

    }else{
         for (let i = 0; i < this.rows; i++){
            for (let j = 0; j < this.cols; j++){
                this.data[i][j] += n;
            }
         }

    }
}


static transpose(matrix){
    let result = new Matrix(matrix.cols, matrix.rows);

    for (let i = 0; i < matrix.rows; i++){
            for (let j = 0; j < matrix.cols; j++){
                result.data[j][i] = matrix.data[i][j];
            }
         }
         return result;

}

static multiply(a, b){


    // matrix product
        if(a.cols !== b.rows){
            
           //console.log('Columns of A must match rows of B')
            return undefined;
        }

     
        let result = new Matrix(a.rows, b.cols);
        for (let i = 0; i < result.rows; i++){
            for (let j = 0; j < result.cols; j++){
                // dot product of values in col
                let sum = 0;
                for(let k = 0; k < a.cols; k++){
                    sum += a.data[i][k] * b.data[k][j];
                }
                result.data[i][j] = sum;
            }
        }
        //console.log(result);
        return result;

}
  multiply(n) {
    if (n instanceof Matrix) {
      if (this.rows !== n.rows || this.cols !== n.cols) {
       // console.log('Columns and Rows of A must match Columns and Rows of B.');
        return;
      }

      // hadamard product
      return this.map((e, i, j) => e * n.data[i][j]);
    } else {
      // Scalar product
      return this.map(e => e * n);
    }
  }

    static map(matrix, func) {
        
    // Apply a function to every element of matrix
    return new Matrix(matrix.rows, matrix.cols)
      .map((e, i, j) => func(matrix.data[i][j], i, j));
  }

map(func){
   
  
        // scalar product
    for (let i = 0; i < this.rows; i++){
        for (let j = 0; j < this.cols; j++){
            let val = this.data[i][j];
            this.data[i][j] = func(val, i, j);
            }
        }
        return this;
    }

    print(){
        console.table(this.data)
    }

}