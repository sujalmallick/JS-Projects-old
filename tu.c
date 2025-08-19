#include <stdio.h>
int main()
{
	int i,j;
	int a[5]={1,2,3,4,5};
	int b[5]={10,11,12,13,14};
	int c[10]={};
	for (i=4,j=0;i>=0;i--,j+2)
	{
		c[j]=a[i];
	}
	for (i=0,j=1;i<4;i++,j+2)
	{
		c[j]=b[i];
	}
	for (i=0;i<10;i++)
	{
		printf("%d ",c[i]);
	}
	return 0;
}