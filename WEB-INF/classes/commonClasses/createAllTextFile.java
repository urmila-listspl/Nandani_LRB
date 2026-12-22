package commonClasses;
import java.lang.*;
import java.beans.*;
import java.sql.*;
import java.io.File;
import java.io.FileWriter;
import java.io.FileReader;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import java.io.OutputStreamWriter;
import java.io.FileOutputStream;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;
import org.w3c.dom.NamedNodeMap;
import javax.xml.transform.*;
import javax.xml.transform.dom.*;
import javax.xml.transform.stream.*;

public class createAllTextFile
{
    public static String writeAllTextFile(String path)throws Exception
   {
	   try
	   {
		    String textFileName=path+"combine.txt";
			OutputStreamWriter out = new OutputStreamWriter(new FileOutputStream(textFileName),"UTF-8");
			String strText="";
		  //       System.out.println("NM "+name.item(0).getNodeValue());
		       	String xmlFileNameArray[]={"locale.xml","marathiFormTitle.xml","marathiAlerts.xml","marathi.xml"};
			for(int fileCount=0;fileCount<xmlFileNameArray.length;fileCount++)
			{
				String xmlFileName=path+xmlFileNameArray[fileCount];
				System.out.println(xmlFileName);
				DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
				DocumentBuilder db = dbf.newDocumentBuilder();
				Document doc = db.parse(xmlFileName);
				doc.getDocumentElement().normalize();
				Node item = doc.getChildNodes().item(0);
				//NodeList firstNode = doc.getElementsByTagName(item.getNodeName());
				NodeList list = doc.getElementsByTagName("*");
				System.out.println(xmlFileName+"==="+list.getLength());
				int i;
				for (i=0; i<list.getLength(); i++)
				 {
					 // Get element
					 Element element = (Element)list.item(i);
					 Node textNode = list.item(i).getFirstChild();
					 String tag=element.getTagName().trim();
					 String id=element.getAttribute("id").trim();
					 String value=textNode.getNodeValue().trim();
					 strText="$"+tag.trim()+"$";
					 if(!id.equals("\r\n")  && !id.equals("") && !id.equals(null))
					 {
						 strText=strText+id+"`";
					 }
					 if(!value.equals("\r\n") && !value.equals("") && !value.equals(null))
					 {
						 strText=strText+value+"`";
					 }
					 out.write(strText);
				 }
				 out.write("###");
			 }
			 out.close();
      }
      catch (Exception e)
      {
        throw new Exception("Error in createTextFile  "+e.toString());
      }
   return "sucess";
   }
}