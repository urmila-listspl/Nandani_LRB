package commonClasses;
import commonClasses.*;
import java.io.File;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;
import org.w3c.dom.NamedNodeMap;
public class read_ini
{
  public static String[] readIni(String baseurl) throws Exception
 {
     String title[]={"database","username","password","conn_String","glob_locale","path"};
     String value[]={"","","","","",""};
      try
      {
//              File file = new File("e://Apache Tomcat 4.0//webapps//ROOT//ERP//config//ERP.xml");
              String tempStr = baseurl;
              tempStr=tempStr.substring((tempStr.indexOf("://")+3),tempStr.length());
              tempStr=tempStr.replaceAll("/","//");

              baseurl=baseurl.substring(0,(baseurl.indexOf("://"))+3)+tempStr+"config//ini.xml";
          //System.out.println("read INI baseurl "+baseurl);
              File file = new File(baseurl);

              DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
              DocumentBuilder db = dbf.newDocumentBuilder();
              Document doc = db.parse(file);
              doc.getDocumentElement().normalize();
              NodeList nodeLst = doc.getElementsByTagName("ini");
              for(int i=0;i<6;i++)
              {
               Node fstNode = nodeLst.item(0);
               Element fstElmnt = (Element) fstNode;
               NodeList fstNmElmntLst = fstElmnt.getElementsByTagName(title[i]);
               Element fstNmElmnt = (Element) fstNmElmntLst.item(0);
               NodeList fstNm = fstNmElmnt.getChildNodes();
               value[i]=((Node) fstNm.item(0)).getNodeValue();
               //System.out.println(title[i] + ((Node) fstNm.item(0)).getNodeValue());
              }
      }
      catch (Exception e)
      {
        throw new Exception("Error in read ini "+e.toString());
      }
  return value;
  }
}
