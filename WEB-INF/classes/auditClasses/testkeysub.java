class testkeysub
{
  public static void main(String s[])

{
	 String dataquery="select sbm_schmcode,sbm_acno,sbm_acname,sbm_acopndt,sbm_clrcurbal from sbaccmstr sbm_acopndt<=" +"#audtodt#";
     int pcd3=dataquery.indexOf("#");
     System.out.println("pcd3=" +pcd3);

	 while (pcd3>0)   // keyword insertion
	 {
		 System.out.println("Inside pcd3+1=" +(pcd3+1));
		 int pc1111=dataquery.indexOf("$",(pcd3)+1);;
		 System.out.println("pc1111=" +pc1111);
		// String keyval=dataquery.substring(pcd3+1,pc1111);
	//	 System.out.println("Keyvalue=:"+keyval);
	//	 String keyvalue=(String)keypair.get(keyval);
	//	 System.out.println("Keyvalue=:"+keyvalue);
		 dataquery=dataquery.substring(0,pcd3)+"====" +dataquery.substring(pc1111+1);
		 System.out.println("dataquery=:"+dataquery);
		 pcd3=dataquery.indexOf("#");
	 }
}
}

