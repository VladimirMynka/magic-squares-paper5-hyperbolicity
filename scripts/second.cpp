#include<bits/stdc++.h>
using namespace std;
using L=long long;
int main(){
for(int m=4;m<=800;m++){
L X=0,Y=0,Z=0;
vector<L> D(m/3+1);
for(int w=0;w<m;w++)for(int i=0;i<m-w;i++){
auto range=[&](int b){return pair<int,int>{max(0,m-w-b),min({w,b,(m-b)/2})};};
auto [a,b]=range(w+i+1);auto [c,d]=range(w-i);
// a<=c. positive diff gains 1 on [a,min(b,c-1)] loses on [max(b+1,c),min(d,c+b-a)]
for(int k=a;k<=min(b,c-1);k++)D[k]+=2*i+1;
for(int k=max(b+1,c);k<=min(d,c+b-a);k++)D[k]-=2*i+1;
}
L s=0;
for(L j=0;j<=m/3;j++){
s+=D[j];L n=m-3*j,b=-2*j;
X+=(n+1)*(32+16*(b*b+2*b*(1-n)))+(n+1)*n*((n-1)*128-(n+2)*256)/6;
Y+=32*(n+1)*(b+1-n);Z+=16*(n+1);
if(m-j<=3)continue;
for(L p:{96,80,64}){
L A=X+p*s;if(A+Y+Z<=0)continue;
L t=1;while(t+3<m-j&&A+Y*(t+1)+Z*(t+1)*(t+1)>0)t++;
cout<<p<<" "<<m<<" "<<j<<" "<<t<<" "<<setprecision(10)<<1.*m/t<<" "<<X+Y*t+Z*t*t<<" "<<s<<" "<<A+Y*t+Z*t*t<<endl;
}
}
}
}
