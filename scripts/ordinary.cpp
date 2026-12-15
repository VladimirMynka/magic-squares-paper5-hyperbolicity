#include<bits/stdc++.h>
using namespace std;
using L=long long; using I=__int128;
const int M=2400;
L c[M+1]={1},r[M+1]={1},l[M+1],q[M+1];
string str(I x){return x<0?"-"+str(-x):x<10?to_string(int(x)):str(x/10)+str(x%10);}
int main(){
for(int j:{1,2,3,1,2,3})for(int i=j;i<=M;i++){r[i]+=r[i-j];}
for(int j:{1,2,3,1,2})for(int i=j;i<=M;i++)c[i]+=c[i-j];
for(int j:{1,2,3})for(int i=j;i<=M;i+=j)l[i]++,q[i]+=i/j;
for(int m=4;m<=M;m++){
I X=32*(I)r[m],Y=32*(I)r[m],Z=16*(I)r[m],D=0;
for(int j=1;j<=m;j++){L u=0;for(int a=1;a<j;a++)u+=l[a]*l[j-a];
X+=(I)r[m-j]*(64*u-64*l[j]-192*q[j]);Y-=64*(I)r[m-j]*l[j];}
for(int w=0;w<m;w++){
auto C=[](int x){return x<0?0LL:c[x];};
auto R=[&](int x){return C(x)-C(x-w-1)-C(x-w-2)-C(x-w-3)+C(x-2*w-3)+C(x-2*w-4)+C(x-2*w-5)-C(x-3*w-6);};
auto A=[&](int b){return b<0?0LL:R(m-b)-R(m-2*b-1)-R(m-2*b-2)+R(m-3*b-3);};
for(int i=0;i<m-w;i++)D+=(2*i+1)*max(0LL,A(w+i+1)-A(w-i));
}
for(int p:{96,80,64}){
int t=0;while(3*(t+3)<m && X+Y*(t+1)+Z*(t+1)*(t+1)+p*D>0)t++;
if(t)cout<<p<<" "<<m<<" "<<t<<" "<<setprecision(10)<<1.*m/t<<" "<<str(X+Y*t+Z*t*t)<<" "<<str(D)<<" "<<str(X+Y*t+Z*t*t+p*D)<<endl;
}
}}
