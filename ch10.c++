#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main(){
vector<string> vec = {"Green", "Black", "Yellow", "Blue"};
//Sort the vector
sort(vec.begin(), vec.end(), greater<string>());
//Display the vector
for(int i = 0; i < vec.size(); i++)
cout << vec.at(i) << " ";
return 0;
}