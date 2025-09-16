var s = '';
for (var i =1; i<6; i++){       
  for (var j =1; j<= i; j++){    
    s+= '1';
  }
    s+= '\n';                       
}
for(var i=5; i>=1; i--){
  for(var j=1;j<=i; j++)
    s+='1';
    s+='\n';
}
console.log(s); 


