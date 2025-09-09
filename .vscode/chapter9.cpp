
// using namespace std;
// void functionName(){
//     cout<<"Panha";
// }
// int main() {
//     functionName();
//     return 0;
// }
#include <iostream>  
using namespace std;

void sum(int a, int b){
    cout<< a+b;
}

int main(){
    int n1,n2,res;

    cout << "Enter the number: ";
    cin >> n1 >>n2;

    sum(n1,n2);
    return 0;
    
}