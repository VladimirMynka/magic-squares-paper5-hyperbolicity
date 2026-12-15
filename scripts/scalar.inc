for(int i=0;i<rows;i++)for(int j=h;j<n;j++){
 int s=int(T[i*n+j]);
 for(int k=l;k<h;k++)s+=int(T[i*n+k])*int(U[k*n+j]);
 T[i*n+j]=float(s);
}
