package auditClasses;


import java.sql.*;
import java.util.*;
import java.sql.*;
//import commonClasses.*;


public class AudHeadData
{
   String adtbatchcd,adtaudithead,adtparameter,adttype,adtautoormanual;
   int  adthradrowno,adtheadrowno,adtheadrowno1,adtpararowno,adtpararowno1;
   String adtparent1,adtparent2,adtparent3;
   int adp1rowno,adp2rowno,adp3rowno;
   Vector v1;
   public AudHeadData()
       {
	       adtbatchcd=new String("****");
	       adtaudithead=new String();
	       adtparameter=new String();
	       adthradrowno=0;
	       adtpararowno=0;
           adtparent1=new String();
	       adtparent2=new String();
	       adtparent3=new String();
	       adp1rowno=0;
	       adp2rowno=0;
	       adp3rowno=0;
	       v1=new Vector();

	   }
   public AudHeadData(String adtbatchcd1,String adtaudithead1,String adtparameter1,int adthradrowno1,
   					  int adtpararowno1,String adtparent1_1,String adtparent2_2, String adtparent3_3,
					  int aprowno1,int aprowno2,int aprowno3,Vector v2)
   {
      adtbatchcd=adtbatchcd1;
	  adtaudithead=adtaudithead1;
	  adtparameter=adtparameter1;
	  adthradrowno=adthradrowno1;
	  adtpararowno=adtpararowno1;
      adtparent1=adtparent1_1;
	  adtparent2=adtparent2_2;
	  adtparent3=adtparent3_3;
	  adp1rowno=aprowno1;
	  adp2rowno=aprowno2;
	  adp3rowno=aprowno3;
	  v1=new Vector();
	  v1=v2;
   }

   public AudHeadData fetch_object_data(Connection audconn,String audhead,String audbatchcd,String hdorpar,int cnt)// throws Exception
   {

   //   System.out.print("audhead ="+audhead+" cnt =  "+cnt);
      String  indsub1="select count(*) cnt from  audit_data where adt_batchcd = '" +audbatchcd ;
	  indsub1=indsub1+"' and  adt_audithead='"+audhead+"'" + " and adt_hradrowno="+cnt;

	  int cnt1 =0;
	  int x;
	  PreparedStatement pstsubhead=null,pstsubhead2 =null,pstsubhead3 =null,pstsubhead4 =null,pstsubhead5 =null;
	  ResultSet rs2=null,rs4=null,rs5=null;

	  PreparedStatement pstsubhead1=null;
	  ResultSet rs3=null;
	  int reccnt=0;
	  try
		{

	     pstsubhead1= audconn.prepareStatement(indsub1);
		 //System.out.println("Before exec query");
		 rs3=pstsubhead1.executeQuery();
		 while(rs3.next())
		 {
		    reccnt=rs3.getInt(1);
		 }
		 rs3.close();
	    }
		catch(SQLException se)
		 {
		   System.out.println("SQLException for checking="+se);
	     }
	 AudHeadData hdobj1,hdobj2;
	 Vector v2=new Vector();
	 System.out.println("Found reccnt ="+reccnt);
// if (reccnt >0)
 //{
 	 String indsubhdqry="select  adt_batchcd, adt_audithead, adt_hradrowno, nvl(adt_parameter,'xxxx')adt_parameter ,";
	 indsubhdqry=indsubhdqry +"nvl(adt_pararowno,0)prowno,nvl(adt_parent1,0)p1,nvl(adt_parent2,0)p2,nvl(adt_parent3,0)p3,";
	 indsubhdqry=indsubhdqry+"nvl(adt_parent1rowno,0)p1rowno,nvl(adt_parent2rowno,0)p2rowno,";
	 indsubhdqry=indsubhdqry+"nvl(adt_parent3rowno,0),nvl(adt_value1,'*')adt_value1,nvl(adt_value2,'*')adt_value2,nvl(adt_value3,'*')adt_value3, nvl(adt_value4,'*')adt_value4, nvl(adt_value5,'*')adt_value5 ";

	 String indsubhdqry1=" select  nvl(adt_value6,'*')adt_value6,  nvl(adt_value7,'*')adt_value7, nvl(adt_value8,'*')adt_value8,nvl(adt_value9,'*')adt_value9";
	 indsubhdqry1=indsubhdqry1+", nvl(adt_value10,'*')adt_value10, nvl(adt_value11,'*')adt_value11, nvl(adt_value12,'*')adt_value12, ";
	 indsubhdqry1=indsubhdqry1+"nvl(adt_value13,'*')adt_value13, nvl(adt_value14,'*')adt_value14,nvl(adt_value15,'*')adt_value15,nvl(adt_value16,'*')adt_value16";
	 indsubhdqry1=indsubhdqry1 +" ,nvl(adt_value17,'*')adt_value17,nvl(adt_value18,'*')adt_value18, nvl(adt_value19,'*')adt_value19 ";


	 String indsubhdqry2=" select nvl(adt_value20,'*')adt_value20, nvl(adt_value21,'*')adt_value21, nvl(adt_value22,'*')adt_value22, nvl(adt_value23,'*')adt_value23,";
	 indsubhdqry2=indsubhdqry2+"nvl(adt_value24,'*')adt_value24, nvl(adt_value25,'*')adt_value25,nvl(adt_value26,'*')adt_value27, nvl(adt_value27,'*')adt_value27,";
	 indsubhdqry2=indsubhdqry2+"nvl(adt_value28,'*')adt_value28, nvl(adt_value29,'*')adt_value29, nvl(adt_value30,'*')adt_value30 ";

	 String indsubhdqry3= " select  nvl(adt_value31,'*')adt_value31, nvl(adt_value32,'*')adt_value32,nvl(adt_value33,'*')adt_value33,nvl(adt_value34,'*')adt_value34,";
	 indsubhdqry3=indsubhdqry3+ "nvl(adt_value35,'*')adt_value35,nvl(adt_value36,'*')adt_value36,nvl(adt_value37,'*')adt_value37,nvl(adt_value38,'*')adt_value38,";     				     indsubhdqry3=indsubhdqry3+ " nvl(adt_value39,'*')adt_value39, nvl(adt_value40,'*')adt_value40, nvl(adt_value41,'*')adt_value41 ";

	 String indsubhdqry4=" select nvl(adt_value42,'*')adt_value42, nvl(adt_value43,'*')adt_value43, nvl(adt_value44,'*')adt_value44,";
	 indsubhdqry4=indsubhdqry4+"nvl(adt_value45,'*')adt_value45,nvl(adt_value46,'*')adt_value46, nvl(adt_value47,'*')adt_value47,nvl(adt_value48,'*')adt_value48,";
	 indsubhdqry4=indsubhdqry4+"nvl(adt_value49,'*')adt_value49 ,nvl(adt_value50,'*')adt_value50 ";

	 String indsubhdqry5=" from audit_data where adt_batchcd = '" +audbatchcd ;
	 indsubhdqry5=indsubhdqry5+"' and  adt_audithead='"+audhead+"'" + " and adt_hradrowno="+cnt;
	// if (cnt >=14 && cnt <=17)
	//if (audhead.equals("TRANSACTION"))
	 System.out.println("query=" +indsubhdqry +indsubhdqry1+indsubhdqry2+indsubhdqry4+indsubhdqry5);
	 System.out.println(" In AudheadData adt_batchcd = '" +audbatchcd + "' and  adt_audithead='"+audhead+"' and adt_hradrowno="+cnt);
	 try
	 {
//	     pstsubhead = audconn.prepareStatement(indsubhdqry +indsubhdqry1+indsubhdqry2+indsubhdqry3+indsubhdqry4+indsubhdqry5);
	     pstsubhead = audconn.prepareStatement(indsubhdqry +indsubhdqry5);
	//	 pstsubhead2= audconn.prepareStatement(indsubhdqry1 +indsubhdqry5);
	//	 pstsubhead3 = audconn.prepareStatement(indsubhdqry2 +indsubhdqry5);
		// pstsubhead4 = audconn.prepareStatement(indsubhdqry3 +indsubhdqry5);
    	 //pstsubhead4 = audconn.prepareStatement(indsubhdqry4 +indsubhdqry5)

		 System.out.println("Before exec query");
		 try
		 {
			 
             
             rs5=pstsubhead3.executeQuery();

		 }
	   	 catch(SQLException se)
	     {
		     System.out.println("Here SQLException ="+se);
	     }
	     catch(Exception e1)
	     {
		     System.out.println("HERE null Exception ="+e1);
	     }
		 System.out.println("after exec query");
	     int k=1;
		 String  s1="";
		 int l;
		 
		 rs2=pstsubhead.executeQuery();
		 while(rs2.next())
		 {   cnt1++;
			 System.out.println("in rs2.next while loop cnt = "+ cnt +" cnt1= "+cnt1);

			 adtbatchcd=rs2.getString(1);adtaudithead=rs2.getString(2);
			 adthradrowno=rs2.getInt(3);
			 adtparameter=rs2.getString(4);
			 adtpararowno=rs2.getInt(5);
			 adtparent1=rs2.getString(6); adtparent2=rs2.getString(7);adtparent3=rs2.getString(8);
			 adp1rowno=rs2.getInt(9);
			 adp2rowno=rs2.getInt(10);
			 adp3rowno=rs2.getInt(11);
			 String colvalue="";
			  x=12;
			  System.out.println("Before 1 - 5 For loop");
			 for (k=0;k<7;k++,x++)                      // adt_value1 to adt_value5
				 {
					//String value= rs2.getString(x);
					//if (value.equals("*")==false)
			  		   //System.out.print("Vector value ="+value + " ");
				    v2.addElement(new String(rs2.getString(x)));
				 }
				 System.out.println("after 1 - 5 FOR loop");

		 }
		 rs2.close();

		/* rs4=pstsubhead2.executeQuery();
		 while(rs4.next())
		 {   cnt1++;
			 //System.out.println("in rs2.next while loop cnt = "+ cnt +" cnt1= "+cnt1);
             //x=1;
			 System.out.println("Before 6 - 19 FOR loop");
			 for (k=1;k<=14;k++)
				 {
					//String value= rs2.getString(x);
					//if (value.equals("*")==false)
			  		   //System.out.print("Vector value ="+value + " ");
				    v2.addElement(new String(rs4.getString(k)));
				 }
				 System.out.println("after 6 - 19 FOR loop");

		 }
		 rs4.close();

		/* while(rs5.next())
		 {   cnt1++;
			 //System.out.println("in rs2.next while loop cnt = "+ cnt +" cnt1= "+cnt1);
			  x=35;
			 for (k=19;k<30;k++,x++)
				 {
					//String value= rs2.getString(x);
					//if (value.equals("*")==false)
					   //System.out.print("Vector value ="+value + " ");
					v2.addElement(new String(rs5.getString(x)));
				 }
				 System.out.println("after FOR loop");

		 }
		 rs5.close();*/

	   }
	   catch(SQLException se)
	   {
		   System.out.println("SQLException ="+se);
	   }
	   catch(Exception e1)
	   {
		   System.out.println("null Exception ="+e1);
	   }
       //System.out.println("1111....");
	   System.out.println("Before Object Return cnt1 = " + cnt1);
	   if (cnt1 > 0)
	   {
	   	   System.out.println("In Object If adthradrowno = "+adthradrowno);
		   hdobj1=new AudHeadData(adtbatchcd,adtaudithead,adtparameter,adthradrowno,adtpararowno,adtparent1,adtparent2,adtparent3 ,adp1rowno,adp2rowno,adp3rowno,v2);
		   System.out.println("Object Created");
		   return hdobj1;
	   }
	   else
	   {
//  }
 // else
		  hdobj2=new AudHeadData();
		  System.out.println("\t\t after blank  object creation"+cnt);
		  return hdobj2;
	   }




	   //System.out.println(" before object creation ");
	/*  if (cnt1 >0 )
	   {
	   //  System.out.println("in cnt1 if cnt = "+ cnt);
		 hdobj1=new AudHeadData(adtbatchcd,adtaudithead,adtparameter,adthradrowno,adtpararowno,adtparent1,adtparent2,adtparent3 ,adp1rowno,adp2rowno,adp3rowno,v2);
		 return hdobj1;
	   }
	   else
	   {
		 System.out.println("in cnt1 else cnt = "+ cnt);
		 hdobj2=	 new AudHeadData();
		  System.out.println(" after blank  object creation");
		 return hdobj2;
	   } */


   }
   public String getadtbatchcd(){return adtbatchcd;}
   public String getadtaudithead(){ return adtaudithead;}
   public String getadtparameter(){return adtparameter;}
   public int getadtheadrowno() { return adtheadrowno;}
   public int getadtpararowno() { return adtpararowno;}
   public String getadtparent1() { return adtparent1;}
   public String getadtparent2() {return adtparent2;}
   public String getadtparent3() { return adtparent3;}
   public int getadp1rowno() { return adp1rowno;}
   public int getadp2rowno() { return adp2rowno;}
   public int getadp3rowno() { return adp3rowno;}
   public  String getValue(int index)
   {
   /*   Enumeration vEnum = v1.elements();
      System.out.println("\nElements in vector:");
      while(vEnum.hasMoreElements())
         {
			String value= (String)vEnum.nextElement();
			if (value.equals("*")==false)
			   System.out.print("Vector value ="+value + " ");
	     }*/



	  //System.out.println("index ="+index);
      //Object obj=v1.elementAt(index-1);
      Object obj=v1.elementAt(index-1);
	  String tobj=new String();
	  tobj= obj.toString();
	  //System.out.println("Object ="+tobj);
	  return tobj;
   }
}