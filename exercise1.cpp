//Group9
//A program ask the user to enter number and display even number
#include <iostream>  // Include input and output
using namespace std;  // Use the stadard namespace (No need for std:)
//Funtion to display even digits from number
int display_even(int num){
    cout << "Even digits:";
    int digit;
    while(num>0){ //repeat until all digit are checked
        //get the last digit
        digit = num % 10; 
        //check if the digit is even
        if (digit % 2 == 0) 
        //show the evendigit
        cout << digit << " ";
        // remove the last digit
        num /= 10;

    }
    return num;
    //go to new line ofter showing all even
    cout << endl;
}

int main(){
    int n;//variable
    // get number from user
    cout <<"Enter an integer: " ; 
    cin >> n;

    //call the function to show even
    // display_even(n); 
    int res = display_even(n);
    cout << res <<endl;

    //end program
    return 0;
}


