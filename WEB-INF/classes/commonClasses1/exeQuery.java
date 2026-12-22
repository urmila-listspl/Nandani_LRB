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
import javax.xml.transform.*;
import javax.xml.transform.dom.*;
import javax.xml.transform.stream.*;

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
       //System.out.println(" formName 1==== "+formName1);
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

//System.out.println("===argassqrystr ==> "+argassqrystr);
            if(lovflg.equals("n") && !assqrystrary[0].equals("nill"))
           		argassqrynvalstr = assignValues(assqrystrary[0],p_values);
           	else if(!argassqrystr.equals("nill"))
           		argassqrynvalstr = assignValues(argassqrystr,p_values);

//System.out.println("===argassqrynvalstr ==> "+argassqrynvalstr);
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
				  if(lovflg.equals("t"))
				  {
					retstr = createXMLTree(finalarglistary,conn);
				  }
				 else
				 {
					retstr = createXML(finalarglistary,conn);
				}
			}

            if(lovflg.equals("su"))
            {
                argassqrystr = getseqQuery(formName, tableName, p_values, "su");
				if(!argassqrystr.equals("nill"))
           			argassqrynvalstr = assignValues(argassqrystr,p_values);
//System.out.println("===argassqrynvalstr For Seq Update ==> "+argassqrynvalstr);

                PreparedStatement ps = conn.prepareStatement(argassqrynvalstr);
                ps.executeUpdate();
                conn.commit();
                ps.cancel();
                ps.close();
                ps=null;
            }

//System.out.println("===retstr ==> "+retstr);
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
        // System.out.println("length "+nodeLst.getLength());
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
//System.out.println(formName);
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
		 //System.out.println(" xmlList ==== "+xmlList);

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
			 //System.out.println(" xmlNm "+xmlNm);
			 File file = new File(xmlNm);
			 DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
			 DocumentBuilder db = dbf.newDocumentBuilder();
			 Document doc = db.parse(file);
			 doc.getDocumentElement().normalize();
			 NodeList nodeLst = doc.getElementsByTagName("table");
			 //System.out.println(" nodeLst.getLength() -- "+nodeLst.getLength());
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
										 //System.out.println("FLD queryString --"+queryString);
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
            String valStrValue=valArray[i];
			 if(valStrValue.trim().toLowerCase().indexOf("select ")!=0)
			 {
				 valStrValue="'"+valArray[i]+"'";
			 }
			retargqrystr = retargqrystr.replaceAll("%"+(i+1)+" ",valStrValue);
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
       //System.out.println("In getArray Assigned Query Is ==> "+qrystr);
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
	  //System.out.println("==========In Create XML==========");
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
						ps3.cancel();
						ps3.close();
                		ps3=null;
					}

				}
                cn.commit();

                 rs2.close();
                rs2=null;
                ps1.cancel();
                ps1.close();
                ps1=null;
                ps2.cancel();
                ps2.close();
                ps2=null;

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
			 System.out.println("assQueryString="+assQueryString);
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
                 ps.cancel();
                 ps.close();
                 rs.close();

//             String colnames = assQueryString.substring(assQueryString.indexOf(" "), assQueryString.indexOf("from"));
             dbcolnmArray = colnames.split(",");
             if(p_lovflg.equals("y"))
                 tableType = "detail";
             {
				try
				{

					DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
					DocumentBuilder builder = factory.newDocumentBuilder();
					Document doc= builder.newDocument();
					Element results = doc.createElement("rows");
					doc.appendChild(results);



					String mst_str = "nill";
					int s = 0;
			        mstwrtflg = 0;
			        //System.out.println(assQueryString);
					PreparedStatement ps3 = cn.prepareStatement(assQueryString);
					ResultSet rs3 = ps3.executeQuery();
					int rowId=1;
					String rowTag="row";
					String columnTag="";
					String rowIdName="";
					String columnIdName="id";
					int len=dbcolnmArray.length;
					while (rs3.next())
					{
						if (tableType.equals("master"))
						{
							rowIdName="no";
							columnTag="column";
							rowId=0;
 						}
						else if (tableType.equals("detail"))
						{
							rowIdName="id";
							columnTag="cell";
							len=len;
						}
						Element row = doc.createElement(rowTag);
						row.setAttribute(rowIdName,""+rowId);
						results.appendChild(row);
						//System.out.println(len+"====dbcolnmArray.length ==="+dbcolnmArray.length);
 						for (int i=0;i<len;i++)
						 {

							   dbvalstr = dbcolnmArray[i].trim();
							//   	System.out.println("i=="+i);
							   mst_str = rs3.getString(i+1);
							   if(rs3.wasNull())
									mst_str = "";
							   else
									mst_str = mst_str.trim();
							Element node = doc.createElement(columnTag);
							//System.out.println("columnTag=="+columnTag);
							node.setAttribute(columnIdName,dbvalstr);
							//System.out.println(" columnIdName="+columnIdName+"=dbvalstr="+dbvalstr);
							node.appendChild(doc.createTextNode(mst_str));
							//System.out.println(" mst_str=="+mst_str);
							row.appendChild(node);
							//System.out.println(" 33  "+"tableType="+tableType+"    "+row);

						 }
						 dbvalstr="dummy1";
					     mst_str=baseurl.trim();
						 Element node = doc.createElement(columnTag);
						 node.setAttribute(columnIdName,dbvalstr);
						 node.appendChild(doc.createTextNode(mst_str));
						 row.appendChild(node);
					     dbvalstr="dummy2";
					     mst_str=""+rowId;
						 node = doc.createElement(columnTag);
						 node.setAttribute(columnIdName,dbvalstr);
						 node.appendChild(doc.createTextNode(mst_str));
						 row.appendChild(node);
						 rowId++;
						 flag=1;
					 }

					DOMSource domSource = new DOMSource(doc);
					TransformerFactory tf = TransformerFactory.newInstance();
					Transformer transformer = tf.newTransformer();
					transformer.setOutputProperty(OutputKeys.OMIT_XML_DECLARATION, "no");
					transformer.setOutputProperty(OutputKeys.METHOD, "xml");
					transformer.setOutputProperty(OutputKeys.ENCODING, "UTF-8");
					StreamResult sr = new StreamResult(fname);
					transformer.transform(domSource, sr);
					 rs3.close();
					 rs3=null;
					 ps3.cancel();
					 ps3.close();
					 ps3=null;
				}
				catch (Exception e)
				{
					System.out.println("Exception For FetchValues Of Master ==> "+e.toString());
					return " fetchValues -> "+e;
				}
             }
             if(flag==0)
             {
				 xmlname="";
			 }

            //System.out.println("Finshing Cretaing XML for tableType --"+tableType+" and table Name --"+tnm+" --xmlname--- "+xmlname);

            return xmlname;
          }
          catch (Exception e)
          {
              throw new Exception("Create XML Not Done ==> "+e.toString());
          }
      }
      else
      {
		 //   System.out.println("innnnnnnnnnnnn=====1111" );
		     dbArray = getArray(assQueryString,cn);
	  //    dbArray=new String(dbArray.getBytes("ISO-8859-1"),"UTF-8");
		//  System.out.println("innnnnnnnnnnnn=====22222222" );


             return dbArray;
      }
   }



 public static String createXMLTree(String []arglistary,Connection cn) throws Exception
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

//System.out.println("==============================================================================");
//System.out.println("==For Session=="+sid+"==fieldName=="+fieldName+"==path=="+path+"==tnm=="+tnm);
System.out.println("==============================================================================");
System.out.println("======bsurl1=="+bsurl1+"==assQueryString=="+assQueryString+"==tableType=="+tableType);
System.out.println("==============================================================================");
//System.out.println("======dbArray=="+dbArray+"==p_lovflg=="+p_lovflg);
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

//System.out.println(tableType+"===="+fname);
				 flag=1;
            	dbArray = getArray(assQueryString,cn);
                int itemNo=0;
//                fw.write("<tree id="+'"'+"0"+'"'+">");
                treeflwrtstr = treeflwrtstr + "<tree id="+'"'+"0"+'"'+">";
//System.out.println("\n\n  dbArray  = "+dbArray);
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
                        treeflwrtstr = treeflwrtstr + "\n<item text="+'"'+"("+dbcolvalArray[1]+") "+dbcolvalArray[0]+'"'+" id="+'"'+dbcolvalArray[1]+'"'+" open="+'"'+"1"+'"'+" call="+'"'+"1"+'"'+" select="+'"'+"1"+'"'+">";
                    }
                    else
                    {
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
                        treeflwrtstr = treeflwrtstr + "\n</item>";
                    }
				}
                treeflwrtstr = treeflwrtstr + "\n</tree>";
                fw.write(treeflwrtstr);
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