//a program ask the user to enter sentence and count vowels, consonants
#include <iostream> // Include input and output 
#include <string> //Include string
using namespace std; // Use the stadard namespace (No need for std:)

int main() {
    // Declare a string variable 'str' to hold the sentence 
    string str;

    //Declare a int variables to keep a count of vowels and consonants
    int vowels=0 , consonants = 0;

    //User enter a sentence
    cout << "Enter the sentence:";

    //Read the entire line of input the user and store it in the str
    getline(cin, str);
    // i loop for counting, starting from 0
    for (int i =0 ; i< str.length(); i++){
        //Change the big to small 
        char ch = tolower(str[i]); 

        //Check if from a to z
        if(ch >= 'a' && ch <= 'z'){
            //check if the character is one of 5 vowel
            if(ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u'){
                vowels++;
            //Checl consonants
            } else {
                consonants++;
            }
        }

    }
    cout <<"Vowels:" << vowels <<endl;
    cout << "Consonants:" << consonants << endl;

    //Return0 to indicate the program executed successfully
    return 0;
}