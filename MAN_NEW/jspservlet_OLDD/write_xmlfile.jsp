<%@page import="java.io.File"%>
<%@page import="java.io.FileNotFoundException"%>
<%@page import="java.io.FileReader"%>
<%@page import="java.io.IOException"%>

<%@page import="javax.xml.parsers.DocumentBuilder"%>
<%@page import="javax.xml.parsers.DocumentBuilderFactory"%>
<%@page import="javax.xml.transform.OutputKeys"%>
<%@page import="javax.xml.transform.Transformer"%>
<%@page import="javax.xml.transform.TransformerFactory"%>
<%@page import="javax.xml.transform.dom.DOMSource"%>
<%@page import="javax.xml.transform.stream.StreamResult"%>

<%@page import="org.w3c.dom.Document"%>
<%@page import="org.w3c.dom.Element"%>
<%@page import="org.w3c.dom.Node"%>
<%@page import="org.w3c.dom.NodeList"%>
<%@page import="org.w3c.dom.Attr"%>
<%@page import="org.xml.sax.SAXException"%>

<%
System.out.println("................In write_xmlfile.jsp ..............................");

String idvalue="";
String selqry="";
String colhe="";
String colwid="";
String colal="";
String xmlsuperfile = "";
try {
	 String path=(String)session.getAttribute("p_path");
	 idvalue=(String)request.getParameter("idval");
	 idvalue=idvalue.toUpperCase();
	 selqry=(String)request.getParameter("selqry");
	 selqry=selqry.toLowerCase();
	 colhe=(String)request.getParameter("coltit");
	 colhe=colhe.toUpperCase();
	 colwid=(String)request.getParameter("colwidth");
	 colwid=colwid.toLowerCase();
	 colal=(String)request.getParameter("colallign");
	 colal=colal.toLowerCase();
		 xmlsuperfile  = path+ "//config//LOV/LRB_LOV.xml";
		 // System.out.println(xmlsuperfile);
		 File  paperfile = new File(xmlsuperfile);
		 //System.out.println(paperfile);
			if((paperfile.exists()))
			{
				DocumentBuilderFactory dbFactory = DocumentBuilderFactory.newInstance();
				DocumentBuilder dBuilder = dbFactory.newDocumentBuilder();
				Document doc = dBuilder.parse(xmlsuperfile);
				
				Node  rootElement = doc.getFirstChild();
				rootElement.appendChild(getLovquery(doc,  idvalue,selqry,colhe, colwid, colal));
				
				TransformerFactory transformerFactory = TransformerFactory.newInstance();
				Transformer transformer = transformerFactory.newTransformer();
				transformer.setOutputProperty(OutputKeys.INDENT, "yes");
				
				DOMSource source = new DOMSource(doc);
				
				StreamResult console = new StreamResult(System.out);
				StreamResult xmlfile = new StreamResult(paperfile);
				
				transformer.transform(source, console);
				transformer.transform(source, xmlfile);
				System.out.println("DONE");
			}
	}
catch (Exception e) {
            e.printStackTrace();
        }
%>
<%!
private static Node getLovquery(Document doc, String id, String query, String title, String width, String allign) {
        Element lovquery = doc.createElement("lovquery");
        lovquery.setAttribute("id", id);
		
        lovquery.appendChild(getLovqueryElements(doc, lovquery, "query", query));
        lovquery.appendChild(getLovqueryElements(doc, lovquery, "colhead", title));
        lovquery.appendChild(getLovqueryElements(doc,lovquery, "colwidth", width));
        lovquery.appendChild(getLovqueryElements(doc, lovquery, "colalign", allign));
        return lovquery;
    }
    //utility method to create text node
    private static Node getLovqueryElements(Document doc, Element element, String name, String value) {
        Element node = doc.createElement(name);
        node.appendChild(doc.createTextNode(value));
        return node;
    }
%>