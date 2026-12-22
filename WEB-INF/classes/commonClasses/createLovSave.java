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

public class createLovSave
{

// create lov xml files
public static String createXml(Connection conn,String path,String module,String formName)
{
  try
	{
	 //System.out.println("Start Create LOV XML");
	 String formXml=path+"/config/"+module+'/'+formName;
	 String xmlList;
	 xmlList=getXmlList(formXml);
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
			 String xmlName;
			 String newfile;
			 xmlName=xmlLstArray[s];
	 //System.out.println(" xmlName -- "+xmlName);
			 newfile=path+"/config/LOV/"+xmlName;
			 String tempfile=path+"/config/LOV/"+"temp.xml";
			 File fChk = new File(newfile);
			 boolean ifpresent = fChk.exists();
/*			 if(ifpresent)
			 {
				newfile=tempfile;
			 }*/
			 if(nnm.item(0).getNodeValue().equals(xmlName))
			 {
				 Element fstElmnt = (Element) fstNode;
				 NodeList fstNmElmntLst = fstElmnt.getElementsByTagName("query");
				 Element fstNmElmnt = (Element) fstNmElmntLst.item(0);
				 NodeList fstNm = fstNmElmnt.getChildNodes();
				 String queryString = fstNm.item(0).getNodeValue();
				 PreparedStatement ps = conn.prepareStatement(queryString);
				 ResultSet rs=ps.executeQuery();
				 PreparedStatement ps1 = conn.prepareStatement(queryString);
				 ResultSet rs1=ps1.executeQuery();
				 ResultSetMetaData rsmd= rs.getMetaData();
				 int r=1;
				 String colnames=" ";
				 String valStr =" ";
				 if(! ifpresent)
				 {
					 File newFile = new File(newfile);
					 FileWriter fw=new FileWriter(newFile);
					 fw.write("<rows>");
					 while (rs.next())
					 {
						fw.write("\n<row id="+'"'+r+'"'+">");
						for(int c=1;c<=rsmd.getColumnCount();c++)
						{
							colnames=rsmd.getColumnName(c);
							valStr = rs.getString(c);
							fw.write("\n<cell id="+'"'+colnames.trim()+'"'+">"+valStr+"</cell>");
						}
						fw.write("\n<cell id="+'"'+"dummy1"+'"'+'>'+newfile+"</cell>");
						fw.write("\n<cell id="+'"'+"dummy2"+'"'+'>'+r+"</cell>");
						r++;
						fw.write("\n</row>");
					 }
					 fw.write("\n</rows>");
					 fw.close();
				 }
				 else
				 {
					 //insertBefore(Node newChild, Node refChild)
					 rs1.last();
					 r=rs1.getRow();
			         File file1 = new File(newfile);
					 DocumentBuilderFactory dbf1 = DocumentBuilderFactory.newInstance();
					 DocumentBuilder db1 = dbf1.newDocumentBuilder();
					 Document doc1 = db1.parse(file1);
					 doc1.getDocumentElement().normalize();
					 NodeList nodeJspLst = doc1.getElementsByTagName("rows");
			         Element nodeJspElmnt = (Element) nodeJspLst.item(0);
					 int r1=nodeJspLst.getLength()+1;
					 Node node2=nodeJspElmnt.getLastChild();
					 node2.setNodeValue("</row>");
					 Node node=nodeJspElmnt.appendChild(node2);
					 node2.setNodeValue("\n<row id="+'"'+r1+'"'+">");
					 node=nodeJspElmnt.appendChild(node2);
					 for(int c=1;c<=rsmd.getColumnCount();c++)
					 {
						colnames=rsmd.getColumnName(c);
						valStr = rs.getString(c);
					    node2.setNodeValue("\n<cell id="+'"'+colnames.trim()+'"'+">"+valStr+"</cell>");
					    node=nodeJspElmnt.appendChild(node2);
					 }
					 node2.setNodeValue("\n<cell id="+'"'+"dummy1"+'"'+'>'+newfile+"</cell>");
					 node=nodeJspElmnt.appendChild(node2);
					 node2.setNodeValue("\n<cell id="+'"'+"dummy2"+'"'+'>'+r+"</cell>");
					 node=nodeJspElmnt.appendChild(node2);
					 node2.setNodeValue("\n</row>");
					 node=nodeJspElmnt.appendChild(node2);
				 }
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