package commonClasses;
import java.lang.*;
import java.beans.*;
import java.sql.*;
import java.io.File;
import java.io.FileWriter;
import java.io.FileReader;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;
import org.w3c.dom.NamedNodeMap;

public class exeQuery
{
/*
   public static String tableType = ""; // value will get from XML
   public static String queryString = ""; // value will get from XML
   public static String dbArray = "";
   public static String assQueryString = queryString;
   public static String values = "";
   public static Connection cn=null;
   public static String path="";
   public static String sid="";
   public static String tnm="";
   public static String fieldName="";
   public static String retstr="";
   public static String p_lovflg="";
   public static String bsurl1="";
   public static String updtQueryString="";
   public static String xmlList="";
   public static int filenm_seq = 0;
   public static String formName="";
*/


   public static String fetchQuery(String formName1,String tableName,String p_fieldName,String p_values,Connection conn,String spath,String Sessionid,String lovflg,String bsurl)throws Exception
   {
       System.out.println(" formName 1==== "+formName1);
       String fnm="";
       try
       {

			String assqrystrary[] = new String[2];
		    assqrystrary[0] = "nill";
		    assqrystrary[1] = "nill";

		    String finalarglistary[] = new String[9];
		    for(int lst=0;lst<finalarglistary.length;lst++)
		    	finalarglistary[lst] = "nill";

		    String argassqrystr = "nill";
		    String argassqrynvalstr = "nill";
		    String resultstrary = "nill";

            String formName = formName1;
            String retstr = "nill";

//System.out.println(Sessionid+"----"+p_values);
            if(lovflg.equals("n"))
            {
                assqrystrary = getQuery(formName, tableName, p_fieldName, p_values, spath);
System.out.println("--assqrystrary--"+assqrystrary);
			}
            else if(lovflg.equals("s")||lovflg.equals("su"))
            {
                argassqrystr = getseqQuery(formName, tableName, p_values, "s");
            }
            else if(lovflg.equals("t"))
                argassqrystr = getlovQuery(formName, tableName, p_values,"tree");
            else
                argassqrystr = getlovQuery(formName, tableName, p_values,"lov");

System.out.println("===argassqrystr ==> "+argassqrystr);
            if(lovflg.equals("n") && !assqrystrary[0].equals("nill"))
           		argassqrynvalstr = assignValues(assqrystrary[0],p_values);
           	else if(!argassqrystr.equals("nill"))
           		argassqrynvalstr = assignValues(argassqrystr,p_values);

System.out.println("===argassqrynvalstr ==> "+argassqrynvalstr);
/*            if(!argassqrynvalstr.equals("nill"))
            	resultstrary = getArray(argassqrynvalstr,conn);

System.out.println("===resultstrary ==> "+resultstrary);
*/
//            if(!resultstrary.equals("nill"))
            if(!argassqrynvalstr.equals("nill"))
            {
				if(Sessionid == null)
					Sessionid = "nill";

				finalarglistary[0] = p_fieldName;
				finalarglistary[1] = spath;
				finalarglistary[2] = tableName;
				finalarglistary[3] = Sessionid;
				finalarglistary[4] = bsurl;
				finalarglistary[5] = argassqrynvalstr;
				finalarglistary[6] = assqrystrary[1];
				finalarglistary[7] = resultstrary;
				finalarglistary[8] = lovflg;
//System.out.println("==============================================================================");
//System.out.println("==For Session=="+Sessionid+"==p_fieldName=="+p_fieldName+"==spath=="+spath+"==tableName=="+tableName);
//System.out.println("==============================================================================");
//System.out.println("======bsurl=="+bsurl+"==assqrystrary[1]=="+assqrystrary[1]+"==assqrystrary[1]=="+assqrystrary[1]);
//System.out.println("==============================================================================");
//System.out.println("======resultstrary=="+resultstrary+"==lovflg=="+lovflg);
//System.out.println("==============================================================================");
	            retstr = createXML(finalarglistary,conn);
			}

            if(lovflg.equals("su"))
            {
                argassqrystr = getseqQuery(formName, tableName, p_values, "su");
				if(!argassqrystr.equals("nill"))
           			argassqrynvalstr = assignValues(argassqrystr,p_values);
System.out.println("===argassqrynvalstr For Seq Update ==> "+argassqrynvalstr);

                PreparedStatement ps = conn.prepareStatement(argassqrynvalstr);
                ps.executeUpdate();
                conn.commit();
                ps.close();
            }
            return retstr;
       }
       catch(Exception e)
       {
           throw new Exception("Fetch Query Not Done ==> "+e.toString());
       }
   }

   public static String getseqQuery(String formName, String tableName, String values, String lflg) throws Exception
   {
	   // read query string from XML
	   String assQueryString = "nill";
      try
      {
         File file = new File(formName);
         DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
         DocumentBuilder db = dbf.newDocumentBuilder();
         Document doc = db.parse(file);
         doc.getDocumentElement().normalize();
         NodeList nodeLst = doc.getElementsByTagName("sequence");
         System.out.println("length "+nodeLst.getLength());
         for (int s = 0; s < nodeLst.getLength(); s++)
         {
             Node fstNode = nodeLst.item(s);
             if (fstNode.getNodeType() == Node.ELEMENT_NODE)
             {
                 NamedNodeMap nnm=nodeLst.item(s).getAttributes();
  //       System.out.println("NM "+nnm.item(0).getNodeValue());
                 if(nnm.item(0).getNodeValue().indexOf(tableName)>-1)
                 {
                     Element fstElmnt = (Element) fstNode;
                     NodeList fstNmElmntLst = fstElmnt.getElementsByTagName("selqry");
                     Element fstNmElmnt = (Element) fstNmElmntLst.item(0);
                     NodeList fstNm = fstNmElmnt.getChildNodes();
                     assQueryString = fstNm.item(0).getNodeValue();
                    if(lflg.equals("su"))
                    {
                     	fstNmElmntLst = fstElmnt.getElementsByTagName("updtqry");
                     	fstNmElmnt = (Element) fstNmElmntLst.item(0);
                     	fstNm = fstNmElmnt.getChildNodes();
//                     	updtQueryString = fstNm.item(0).getNodeValue();
                     	assQueryString = fstNm.item(0).getNodeValue();
                        break;
                    }
                     break;
                 }
             }
         }
      }
      catch (Exception e)
      {
          throw new Exception("Get Sequence Query Not Done ==> "+e.toString());
      }
      return assQueryString;
   }


   public static String getlovQuery(String formName, String queryName, String values,String str) throws Exception
   {
	  String assQueryString = "nill";
	  String queryString = "nill";
      try
      {
System.out.println(formName);
         File file = new File(formName);
         DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
         DocumentBuilder db = dbf.newDocumentBuilder();
         Document doc = db.parse(file);
         doc.getDocumentElement().normalize();
         NodeList nodeLst = doc.getElementsByTagName(str);
         for (int s = 0; s < nodeLst.getLength(); s++)
         {
             Node fstNode = nodeLst.item(s);

             Element fstElmnt = (Element) fstNode;
             NodeList nodesecLst = fstElmnt.getElementsByTagName(str+"query");
             assQueryString = "";
             for (int sn = 0; sn < nodesecLst.getLength(); sn++)
             {

                 Node fstsubNode = nodesecLst.item(sn);
                 NamedNodeMap snm=fstsubNode.getAttributes();
                 if(snm.item(0).getNodeValue().indexOf(queryName)>-1)
                 if (fstsubNode.getNodeType() == Node.ELEMENT_NODE)
                 {
                       Element fstsubElmnt = (Element) fstsubNode;
                       NodeList fstNmElmntLst = fstsubElmnt.getElementsByTagName("query");
                       Element fstNmElmnt = (Element) fstNmElmntLst.item(0);
                       NodeList fstNm = fstNmElmnt.getChildNodes();
                       queryString = ((Node) fstNm.item(0)).getNodeValue();
System.out.println(queryString);
                       assQueryString=queryString;
                       break;
                 }
             }
          }
      }
      catch (Exception e)
      {
          throw new Exception("Get LOV Query Not Done ==> "+e.toString());
      }
      return assQueryString;
   }

   public static String[] getQuery(String formName, String tableName, String fieldName, String values, String path) throws Exception
   {
	   String aryofqryntype[] = new String [2];
	   // read query string from XML
	 String xmlList=formName+",";
	 String assQueryString = "nill";
	 String queryString = "nill";
	 String tableType = "nill";
	 int flag=0;

	 try
	 {
         File file = new File(formName);
         System.out.println(" formName ==== "+formName);
         DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
         DocumentBuilder db = dbf.newDocumentBuilder();
         Document doc = db.parse(file);
         doc.getDocumentElement().normalize();
		 NodeList nodeJspLst = doc.getElementsByTagName("includeJsp");
		 if(nodeJspLst.getLength() > 0)
		 {
			 Element nodeJspElmnt = (Element) nodeJspLst.item(0);
			 if(nodeJspElmnt.hasChildNodes())
			 {
				 NodeList fstNmjsp = nodeJspElmnt.getChildNodes();
				 fstNmjsp = nodeJspElmnt.getChildNodes();
				 xmlList = xmlList+fstNmjsp.item(0).getNodeValue();
			 }
	     }
		 System.out.println(" xmlList ==== "+xmlList);

	 }
      catch (Exception e)
      {
          //throw new Exception("Jsp Read Not Done "+e.toString());
                 System.out.println("Jsp Read Not Done From Get Query ==> "+e.toString());
           e.printStackTrace();
      }
      try
      {
	 	 String xmlLstArray[] = xmlList.split(",");
	 	 int xmlno=0;
	 	 for(;xmlno<xmlLstArray.length;xmlno++)
	 	 {
			 String xmlNm="";
			 if (xmlno!=0)
			 {
			 	xmlNm=path+"//"+xmlLstArray[xmlno];
			 }
			 else
			 {
				 xmlNm=formName;
			 }
			 System.out.println(" xmlNm "+xmlNm);
			 File file = new File(xmlNm);
			 DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
			 DocumentBuilder db = dbf.newDocumentBuilder();
			 Document doc = db.parse(file);
			 doc.getDocumentElement().normalize();
			 NodeList nodeLst = doc.getElementsByTagName("table");
			 System.out.println(" nodeLst.getLength() -- "+nodeLst.getLength());
			 for (int s = 0; s < nodeLst.getLength(); s++)
			 {
				 Node fstNode = nodeLst.item(s);
				 if (fstNode.getNodeType() == Node.ELEMENT_NODE)
				 {
					 NamedNodeMap nnm=nodeLst.item(s).getAttributes();
					 if(nnm.item(0).getNodeValue().equals(tableName))
					 {
			 //System.out.println(" tableName -- "+tableName);
						 Element fstElmnt = (Element) fstNode;
						 NodeList fstNmElmntLst = fstElmnt.getElementsByTagName("type");
						 Element fstNmElmnt = (Element) fstNmElmntLst.item(0);
						 NodeList fstNm = fstNmElmnt.getChildNodes();
						 tableType = fstNm.item(0).getNodeValue();
						 aryofqryntype[1] = tableType;

						 fstNmElmntLst = fstElmnt.getElementsByTagName("query");
						 fstNmElmnt = (Element) fstNmElmntLst.item(0);
						 fstNm = fstNmElmnt.getChildNodes();
						   //System.out.println("  fstNm.item(0) -- "+ fstNm.item(0));
						 queryString = fstNm.item(0).getNodeValue();
			 //System.out.println(" TB queryString -- "+queryString);
						 assQueryString=queryString;
						 if(!fieldName.equals("nill"))
						 {
							 NodeList nodesecLst = fstElmnt.getElementsByTagName("field");
							 for (int sn = 0; sn < nodesecLst.getLength(); sn++)
							 {
								 Node secNode = nodesecLst.item(sn);
								 if(secNode.getNodeType() == Node.ELEMENT_NODE)
								 {
									 NamedNodeMap snm=nodesecLst.item(sn).getAttributes();
									 if(snm.item(0).getNodeValue().equals(fieldName))
									 {
										 Element fst = (Element) secNode;
										 fstNmElmntLst = fst.getElementsByTagName("fieldquery");
										 fstNmElmnt = (Element) fstNmElmntLst.item(0);
										 fstNm = fstNmElmnt.getChildNodes();
										 queryString = fstNm.item(0).getNodeValue();
										 System.out.println("FLD queryString --"+queryString);
										 assQueryString=queryString;
										// System.out.println("assQueryString ==> "+assQueryString);
										 flag=1;
										 break;
									 }
								 }
							 }
						 }
					 }
				 }
				 if (flag==1)
				 {
					 break;
				 }
			 }
			 if (flag==1)
			 {
				 break;
			 }
		}
      }
      catch (Exception e)
      {
//          throw new Exception("Get Query Not Done ==> "+e.toString());
           System.out.println("Get Query Not Done From Get Query ==> "+e.toString());
           e.printStackTrace();
      }
      aryofqryntype[0] = assQueryString;
      return aryofqryntype;
   }


   public static String assignValues(String argqrystr,String argvalstr)
   {
	   String retargqrystr = "nill";
	   retargqrystr = argqrystr;
	   // assign dynamic values to the query
/*	   String assQueryString1[]=assQueryString.split("%");
       String valArray1[] = values.split("~");
*/
	   String assQueryString1[] = retargqrystr.split("%");
       String valArray1[] = argvalstr.split("~");
	   if (assQueryString1.length>valArray1.length-1)
	   {
		   for(int perCnt=valArray1.length-1;perCnt<assQueryString1.length;perCnt++)
		   {
			   argvalstr=argvalstr+"~";
		   }
	   		argvalstr=argvalstr+"#";
	   }
       String valArray[] = argvalstr.split("~");
       for (int i=0;i<(valArray.length);i++)
       {
          try
          {
            retargqrystr = retargqrystr.replaceAll("%"+(i+1)+" ","'"+valArray[i]+"'");
	   	  }
	   	  catch(Exception e)
	   	  {
		  }
       }
       int perCnt=1;
      while(retargqrystr.indexOf("%")!=-1 && perCnt<=valArray.length)
      {
		  if (retargqrystr.indexOf("%"+perCnt)!=-1)
		  {
		   		retargqrystr = retargqrystr.replaceAll("%"+perCnt,"''");
	   	   }
		   perCnt++;
	   }
       if ((retargqrystr.toUpperCase()).indexOf(" ORDER BY ") !=-1)
       {
			String prevOrderByStr = retargqrystr.substring(0,(retargqrystr.toUpperCase()).indexOf("ORDER BY"));
			String afterOrderByIndex = retargqrystr.substring((retargqrystr.toUpperCase()).indexOf("ORDER BY"));
			afterOrderByIndex = afterOrderByIndex.replaceAll("'","");
			retargqrystr = prevOrderByStr+ afterOrderByIndex;
       }

       return retargqrystr;

   }

   public static String getArray(String qrystr,Connection cnn) throws Exception
   {
	   // pass the query to databse engine & get the array of values
       // pass query to database engine & get the array & assign to dbArray
       String dbArray = "";
       try
       {
       System.out.println("In getArray Assigned Query Is ==> "+qrystr);
            dbArray = commonClasses.dbEnginePack.dbEngine.fetchValues(qrystr,cnn);
       }
       catch(Exception E)
       {
           System.out.println("Execute Query Not Done From GetArray ==> "+E.toString());
           E.printStackTrace();
       }
       //dbArray = "100~101~3000~abc#200~201~4000~lmn";
       return dbArray;
   }

   public static String createXML(String []arglistary,Connection cn) throws Exception
   {
	   // read array and create XML
	  System.out.println("==========In Create XML==========");
	  int filenm_seq = 0;
	  String fieldName 		= arglistary[0];
	  String path 			= arglistary[1];
	  String tnm 			= arglistary[2];
	  String sid 			= arglistary[3];
	  String bsurl1 		= arglistary[4];
	  String assQueryString = arglistary[5];
	  String tableType 		= arglistary[6];
//	  String dbArray 		= arglistary[7];
	  String dbArray 		= "";
	  String p_lovflg 		= arglistary[8];

      int dtlwrtflg = 0,mstwrtflg = 0;
	  String mstflwrtstr = "";
	  String dtlflwrtstr = "";
	  String treeflwrtstr = "";

System.out.println("==============================================================================");
System.out.println("==For Session=="+sid+"==fieldName=="+fieldName+"==path=="+path+"==tnm=="+tnm);
System.out.println("==============================================================================");
System.out.println("======bsurl1=="+bsurl1+"==assQueryString=="+assQueryString+"==tableType=="+tableType);
System.out.println("==============================================================================");
System.out.println("======dbArray=="+dbArray+"==p_lovflg=="+p_lovflg);
System.out.println("==============================================================================");
      if(fieldName.equals("nill"))
      {

            try
            {
                PreparedStatement ps1 = cn.prepareStatement("update sequences_mst_gen "+
				   										  	 " set sqm_curseqno = sqm_curseqno + 1 "+
			   	 										   " where sqm_name = 'FILENM_SEQ' "+
			   	 										     " and sqm_module = 'GEN'");
                ps1.executeUpdate();
                PreparedStatement ps2 = cn.prepareStatement("select sqm_curseqno "+
                											 " from sequences_mst_gen "+
			   	 										    " where sqm_name = 'FILENM_SEQ' "+
			   	 										     " and sqm_module = 'GEN'");
				ResultSet rs2=ps2.executeQuery();
				if(rs2.next())
				{
					filenm_seq = rs2.getInt(1);
					if(filenm_seq==32000)
					{
						PreparedStatement ps3 = cn.prepareStatement("update sequences_mst_gen "+
																	 " set sqm_curseqno = 0 "+
																   " where sqm_name = 'FILENM_SEQ' "+
																	 " and sqm_module = 'GEN'");
						ps3.executeUpdate();
					}

				}
                cn.commit();
                rs2.close();
                ps1.close();
                ps2.close();
			}
			catch(Exception ee)
			{
				System.out.println("Exception Occurs For Getting File Name Sequence "+ee.toString());
			}

          String fname = path+"config//tempxml//"+tnm+"_"+sid+"_"+filenm_seq+".XML";
          String baseurl = bsurl1+"config//tempxml//"+tnm+"_"+sid+"_"+filenm_seq+".XML";
          String xmlname=tnm+"_"+sid+"_"+filenm_seq+".XML";

          try
          {
             String dbrowvalArray[];
             String dbcolvalArray[];
             String dbcolnmArray[];
             String dbcolnmaliasArray[];
             String dbvalstr;
             String colnames=new String();
             PreparedStatement ps = cn.prepareStatement(assQueryString);
             ResultSet rs=ps.executeQuery();
             ResultSetMetaData rsmd= rs.getMetaData();
             int flag=0;
             for(int i=1;i<=rsmd.getColumnCount();i++)
                {
                    if (colnames.equals(""))
                    {
                        colnames=rsmd.getColumnName(i);
                    }
                    else
                    {
                        colnames=colnames+","+rsmd.getColumnName(i);
                    }
                 }
//             String colnames = assQueryString.substring(assQueryString.indexOf(" "), assQueryString.indexOf("from"));
             dbcolnmArray = colnames.split(",");
             if(p_lovflg.equals("y"))
                 tableType = "detail";
             else if(p_lovflg.equals("t"))
                 tableType = "tree";

             File fn = new File(fname);
/*             boolean ifpresent = fn.exists();
             boolean ifdeleted ;
             while(ifpresent)
             {
                 ifdeleted = fn.delete();
                 if(!ifdeleted)
                 {
                     ifpresent = fn.exists();
                 }
                 else
                 {
                     break;
                 }
             }*/

             File fn1 = new File(fname);
             FileWriter fw=new FileWriter(fn1);

System.out.println(tableType+"===="+fname);
             if (tableType.equals("master"))
             {
				try
				{
//					 fw.write("<rows>");
//					 fw.write("\n<row no="+'"'+0+'"'+">");
					 String mst_str = "nill";
					 //dbcolvalArray = dbArray.split("~");
					int s = 0;
			        mstwrtflg = 0;
					PreparedStatement ps3 = cn.prepareStatement(assQueryString);
					ResultSet rs3 = ps3.executeQuery();
					while (rs3.next())
					{
						 flag=1;
						 if(s==0)
						 {
//							 fw.write("<rows>");
//							 fw.write("\n<row no="+'"'+0+'"'+">");
							 mstflwrtstr = "<rows>";
							 mstflwrtstr = mstflwrtstr + "\n<row no="+'"'+0+'"'+">";
							 mstwrtflg = 1;
						 }
						 for (int i=0;i<(dbcolnmArray.length);i++)
						 {
							 dbvalstr = dbcolnmArray[i].trim();
							 mst_str = rs3.getString(i+1);
							 if(rs3.wasNull())
								mst_str = "null";
							 else
								mst_str = mst_str;
System.out.println("mst_str==="+mst_str+"=dbvalstr="+dbvalstr);

//							 fw.write("\n<column id="+'"'+dbvalstr+'"'+">"+mst_str.trim()+"</column>");
							 mstflwrtstr = mstflwrtstr + "\n<column id="+'"'+dbvalstr+'"'+">"+mst_str.trim()+"</column>";
						 }
						 s = s + 1;
					 }
						System.out.println("dbcolnmArray Master ==> "+dbcolnmArray);
					 if(mstwrtflg == 1)
					 {
//					 	fw.write("\n</row>");
						mstflwrtstr = mstflwrtstr + "\n</row>";
//					 	fw.write(mstflwrtstr);
				 	 }
					 else
					 {
						System.out.println("dbArray Master ==> "+dbArray);
//						return dbArray;
//					 	throw new Exception();
                        return "Exception For FetchValues Of Master";
					 }
					 rs3.close();
					 ps3.close();
				}
				catch (Exception e)
				{
					System.out.println("Exception For FetchValues Of Master ==> "+e.toString());
					return " fetchValues -> "+e;
				}
             }
             else if(tableType.equals("detail"))
             {
//                 fw.write("<rows>");
//				 dbrowvalArray = dbArray.split("#");
                 String dummy1 = "dummy1";
                 String dummy2 = "dummy2";
//                 for (int i=0;i<(dbrowvalArray.length);i++)
				 try
				 {
					int i = 0;
			        dtlwrtflg = 0;
					PreparedStatement ps4 = cn.prepareStatement(assQueryString);
					ResultSet rs4 = ps4.executeQuery();
					while(rs4.next())
                 	{
						 flag=1;
						 if(i==0)
						 {
//			                 fw.write("<rows>");
			                 dtlflwrtstr = "<rows>";
			                 dtlwrtflg = 1;
					 	  }
//						 fw.write("\n<row id="+'"'+(i+1)+'"'+">");
						 dtlflwrtstr = dtlflwrtstr + "\n<row id="+'"'+(i+1)+'"'+">";
						 //dbcolvalArray = dbrowvalArray[i].split("~");
						 for (int j=0;j<(dbcolnmArray.length);j++)
						 {
							 dbvalstr = dbcolnmArray[j].trim();
							 String st1 = new String();
							 int ind = dbvalstr.indexOf(" ");
							 if(ind > -1)
							 {
								dbcolnmaliasArray = dbvalstr.split(" ");
								String chkstr = rs4.getString(j+1);
								if(rs4.wasNull())
									st1 = "";
								else
									st1 = chkstr;
//								fw.write("\n<cell id="+'"'+dbcolnmaliasArray[1].trim()+'"'+">"+st1+"</cell>");
								dtlflwrtstr = dtlflwrtstr + "\n<cell id="+'"'+dbcolnmaliasArray[1].trim()+'"'+">"+st1+"</cell>";
							 }
							 else
							 {
								String chkst = rs4.getString(j+1);
								if(rs4.wasNull())
									st1 = "";
								else
									st1 = chkst;
//								fw.write("\n<cell id="+'"'+dbvalstr+'"'+">"+st1+"</cell>");
								dtlflwrtstr = dtlflwrtstr + "\n<cell id="+'"'+dbvalstr+'"'+">"+st1+"</cell>";
							 }
						 }
//						 fw.write("\n<cell id="+'"'+dummy1+'"'+">"+baseurl+"</cell>");
//						 fw.write("\n<cell id="+'"'+dummy2+'"'+">"+(i+1)+"</cell>");
//						 fw.write("\n</row>");
						 dtlflwrtstr = dtlflwrtstr + "\n<cell id="+'"'+dummy1+'"'+">"+baseurl+"</cell>";
						 dtlflwrtstr = dtlflwrtstr + "\n<cell id="+'"'+dummy2+'"'+">"+(i+1)+"</cell>";
						 dtlflwrtstr = dtlflwrtstr + "\n</row>";
						 i = i + 1;
				 	 }
					 rs4.close();
					 ps4.close();

					 if(dtlwrtflg == 0)
					 {
					 	//throw new Exception();
					 	return "Exception For FetchValues Of Detail";
					 }
//					 else
//						 fw.write(dtlflwrtstr);

//					 	return dbArray;
                 }
				catch (Exception e)
				{
					System.out.println("Exception For FetchValues Of Detail ==> "+e.toString());
	           		e.printStackTrace();
              		throw new Exception("Exception For FetchValues Of Detail ==> "+e.toString());
//					return " fetchValues -> "+e;
				}
             }
             else if(tableType.equals("tree"))
             {
				 flag=1;
            	dbArray = getArray(assQueryString,cn);
                int itemNo=0;
//                fw.write("<tree id="+'"'+"0"+'"'+">");
                treeflwrtstr = treeflwrtstr + "<tree id="+'"'+"0"+'"'+">";
System.out.println("\n\n  dbArray  = "+dbArray);
                dbrowvalArray = dbArray.split("#");
                String dummy1 = "dummy1";
                String dummy2 = "dummy2";
                int curlevel=0;
                int nxtlevel=0;
                for (int i=0;i<(dbrowvalArray.length);i++)
                {

                    dbcolvalArray = dbrowvalArray[i].split("~");
                    String nextRowValArray[]=dbrowvalArray[i].split("~");
                    if((i+1)<(dbrowvalArray.length))
                    {
                        nextRowValArray = dbrowvalArray[i+1].split("~");
					}
					itemNo++;
                    if(i==0)
                    {
//                        fw.write("\n<item text="+'"'+"("+dbcolvalArray[1]+") "+dbcolvalArray[0]+'"'+" id="+'"'+dbcolvalArray[1]+'"'+" open="+'"'+"1"+'"'+" call="+'"'+"1"+'"'+" select="+'"'+"1"+'"'+">");
                        treeflwrtstr = treeflwrtstr + "\n<item text="+'"'+"("+dbcolvalArray[1]+") "+dbcolvalArray[0]+'"'+" id="+'"'+dbcolvalArray[1]+'"'+" open="+'"'+"1"+'"'+" call="+'"'+"1"+'"'+" select="+'"'+"1"+'"'+">";
                    }
                    else
                    {
//                        fw.write("\n<item text="+'"'+"("+dbcolvalArray[1]+") "+dbcolvalArray[0]+'"'+" id="+'"'+dbcolvalArray[1]+'"'+">");
                        treeflwrtstr = treeflwrtstr + "\n<item text="+'"'+"("+dbcolvalArray[1]+") "+dbcolvalArray[0]+'"'+" id="+'"'+dbcolvalArray[1]+'#'+itemNo+'"'+">";
					}
                    curlevel=Integer.parseInt(dbcolvalArray[2]);
                    if ((i+1)==dbrowvalArray.length)
                    {
                        nxtlevel=1;
                    }
                    else
                    {
                        nxtlevel=Integer.parseInt(nextRowValArray[2]);
                    }
                    for(int j=curlevel;j>=nxtlevel;j--)
                    {
//                        fw.write("\n</item>");
                        treeflwrtstr = treeflwrtstr + "\n</item>";
                    }
				}
             }
            if (tableType.equals("tree"))
            {
//                fw.write("\n</tree>");
                treeflwrtstr = treeflwrtstr + "\n</tree>";
                fw.write(treeflwrtstr);
            }
            else
            {
				if(mstwrtflg == 1)
				{
					mstflwrtstr = mstflwrtstr + "\n</rows>";
					fw.write(mstflwrtstr);
				}
				else if(dtlwrtflg == 1)
				{
					dtlflwrtstr = dtlflwrtstr + "\n</rows>";
					fw.write(dtlflwrtstr);
				}
            }
            fw.close();
            if(flag==0)
            {
				xmlname="";
			}
            System.out.println("Finshing Cretaing XML for tableType --"+tableType+" and table Name --"+tnm);
            return xmlname;
          }
          catch (Exception e)
          {
              throw new Exception("Create XML Not Done ==> "+e.toString());
          }
      }
      else
      {
		     dbArray = getArray(assQueryString,cn);
             return dbArray;
      }
   }
}