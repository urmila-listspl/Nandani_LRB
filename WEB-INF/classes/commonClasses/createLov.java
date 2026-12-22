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

public class createLov
{

// create lov xml files
public static String createXml(Connection conn,String path,String module,String formName)
{
  try
	{
     String xmlName,newFile,tempFile;
	 //System.out.println("Start Create LOV XML");
	 String formXml=path+"/config/"+module+'/'+formName;
	 String xmlList;
	 FileWriter fw;
	 if (formName.equals("null") || formName.equals(null)|| formName.equals("NULL"))
	  {
		xmlList="NULL,";
      }
     else
     {
		xmlList=getXmlList(formXml);
     }
//	 System.out.println("formXml "+formXml);
	 String lovFile=path+"/config/LOV/lovfile.xml";
	 String xmlLstArray[] = xmlList.split(",");
	 File file = new File(lovFile);
	 DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
	 DocumentBuilder db = dbf.newDocumentBuilder();
	 Document doc = db.parse(lovFile);
	 doc.getDocumentElement().normalize();
	 NodeList nodeLst = doc.getElementsByTagName("lovquery");
	 //System.out.println(" nodeLst.getLength() -- "+nodeLst.getLength());
	 for (int s = 0; s < nodeLst.getLength(); s++)
	 {
		 Node fstNode = nodeLst.item(s);
		 if (fstNode.getNodeType() == Node.ELEMENT_NODE)
		 {
			 NamedNodeMap nnm=nodeLst.item(s).getAttributes();
			 if (formName.equals("null") || formName.equals(null) || formName.equals("NULL"))
			 {
				 xmlName=nnm.item(0).getNodeValue();
			 }
			 else
			 {
				 try
				 {
				 xmlName=xmlLstArray[s];
			 	 }
			 	 catch(Exception e)
			 	 {
					 xmlName="NULL";
				  }
			 }
	 //System.out.println(" xmlName -- "+xmlName);
			 newFile=path+"config/LOV/"+xmlName;
			 tempFile=path+"config/LOV/"+"temp.xml";
			 File fChk = new File(newFile);
			 int ifnew=0 ;
			 if (formName.equals("null") || formName.equals(null)|| formName.equals("NULL"))
			 {
				 ifnew=0;
				 boolean ifpresent = fChk.exists();
				 boolean ifdeleted ;
				 while(ifpresent)
				 {
					 ifdeleted = fChk.delete();
					 if(!ifdeleted)
					 {
						 ifpresent = fChk.exists();
					 }
					 else
					 {
						 break;
					 }
				 }
			 }
			 else
			 {
				 ifnew=1;
			 }
			 if(nnm.item(0).getNodeValue().equals(xmlName))
			 {
				 Element fstElmnt = (Element) fstNode;
				 NodeList fstNmElmntLst = fstElmnt.getElementsByTagName("query");
				 Element fstNmElmnt = (Element) fstNmElmntLst.item(0);
				 NodeList fstNm = fstNmElmnt.getChildNodes();
				 String queryString = fstNm.item(0).getNodeValue();
				 PreparedStatement ps = conn.prepareStatement(queryString);
				 PreparedStatement ps1 = conn.prepareStatement(queryString);
				 ResultSet rs=ps.executeQuery();
				 ResultSet rs1=ps1.executeQuery();
				 ResultSetMetaData rsmd= rs.getMetaData();
				 int rowIdCnt=0;
				 rowIdCnt=getIdCount(newFile);
	 //System.out.println(" rowIdCnt -- "+rowIdCnt);
	             rs1.last();
				 int rowCnt=rs1.getRow();
	 //System.out.println(" rowCnt -- "+rowCnt);
				 String fileNm="  ";
				 if (ifnew==0)
				   {
					 File newFile1 = new File(newFile);
					 fileNm=newFile;
	                 rs.next();
				   }
				 else
				   {
					   if (rowIdCnt!=rowCnt)
					   {
						   File tempFile1 = new File(tempFile);
						   fileNm=tempFile;
						   rs.last();
					   }
				   }

				 int r=1;
				 String colnames=" ";
				 String valStr =" ";
			     fw=new FileWriter(fileNm);
				 fw.write("<rows>");
				 while(true)
				 {
					fw.write("\n<row id="+'"'+r+'"'+">");
					for(int c=1;c<=rsmd.getColumnCount();c++)
					{
						colnames=rsmd.getColumnName(c);
						valStr = rs.getString(c);
						fw.write("\n<cell id="+'"'+colnames.trim()+'"'+">"+valStr+"</cell>");
					}
					fw.write("\n<cell id="+'"'+"dummy1"+'"'+'>'+newFile+"</cell>");
					fw.write("\n<cell id="+'"'+"dummy2"+'"'+'>'+r+"</cell>");
					r++;
					fw.write("\n</row>");
					if (!rs.next())
					{
						break;
				    }
				 }
				 fw.write("\n</rows>");
				 fw.close();
//				 String command = "cmd /C start "+path+"\\bkp.bat ";
				 String command = "cmd copy "+newFile+"+"+tempFile+' '+newFile;
				 Runtime rt = Runtime.getRuntime();
				 Process pr = rt.exec(command);
				 command = "cmd delete "+tempFile;
//				 pr = rt.exec(command);

//				 break;
			  }
		 }
	 }
   }
   catch (Exception e)
	{
	 System.out.println("Create XML Not Done "+e.toString());
	e.printStackTrace();
	}
  System.out.println("Create XML Done");
  return "Create XML Done";
}

public static int getIdCount(String xmlName)
{
	int rowIdCnt=0;
try{
		 //System.out.println(" In getIdCount==> "+xmlName);
	 File file = new File(xmlName);
	 DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
	 DocumentBuilder db = dbf.newDocumentBuilder();
	 Document doc = db.parse(xmlName);
	 doc.getDocumentElement().normalize();
	 NodeList nodeLst = doc.getElementsByTagName("row");
	 //System.out.println(" nodeLst.getLength() -- "+nodeLst.getLength());
	 rowIdCnt=nodeLst.getLength();
		 //System.out.println("rowIdCnt ==> "+rowIdCnt);
   }
catch (Exception e)
  {
		 //System.out.println("getIdCount ==> "+e.toString());
   e.printStackTrace();
  }
     return rowIdCnt;
}

// get xml list from formxml file
public static String getXmlList(String formXml)
{
	String xmlList=null;
	try
		 {
	         File file = new File(formXml);
	         //System.out.println(" formXml ==== "+formXml);
	         DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
	         DocumentBuilder db = dbf.newDocumentBuilder();
	         Document doc = db.parse(file);
	         doc.getDocumentElement().normalize();
			 NodeList nodeJspLst = doc.getElementsByTagName("lovXml");
			 if(nodeJspLst.getLength() > 0)
			 {
				 Element nodeJspElmnt = (Element) nodeJspLst.item(0);
				 if(nodeJspElmnt.hasChildNodes())
				 {
					 NodeList fstNmjsp = nodeJspElmnt.getChildNodes();
					 fstNmjsp = nodeJspElmnt.getChildNodes();
					 xmlList = fstNmjsp.item(0).getNodeValue();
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
   return xmlList;
}
// conn - for Connection
// path - baseurl eg. baseurl.substring(0,baseurl.indexOf("ERP")+3)
// module - which module eg. AFI
// formName - name of form xml name eg.accounts_mst_afi_frm

}