#include<bits/stdc++.h>
using namespace std;
using L=long long;
int main(){for(int m=4;m<=800;m++){
L X=0,Y=0,Z=0,D[200]={};
for(int w=0;w<m;w++)for(int i=0;i<m-w;i++){
auto A=[&](int B,int c){return max(0,1+min({(m-5*c)/3,w-c,B-c,(m-3*c-B+10000)/2-5000})-max(0,m-2*c-w-B));};
int a=0;
for(int c=0;c<=min(w,m/5);c++){
int b=a+A(w+i+1,c)-A(w-i,c);
D[c]+=(2*i+1)*(max(b,0)-max(a,0));a=b;}
}
L s=0;
for(L c=0;5*c<=m;c++){
s+=D[c];
for(L b=0;3*b+5*c<=m;b++){
L n=m-3*b-4*c,j=b+c;
X+=(n+1)*(32+16*(4*j*j-4*j*(1-n)))+(n+1)*n*((n-1)*128-(n+2)*256)/6;
Y+=32*(n+1)*(1-2*j-n);Z+=16*(n+1);}
for(int p:{96,80,64}){
int t=0;while(m-(m+c)/3>t+3 && X+Y*(t+1)+Z*(t+1)*(t+1)+p*s>0)t++;
if(t)cout<<p<<" "<<m<<" "<<t<<" "<<setprecision(10)<<1.*m/t<<" "<<X+Y*t+Z*t*t<<" "<<s<<" "<<X+Y*t+Z*t*t+p*s<<" "<<c<<"\n";
}}}}
