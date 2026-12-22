<%@page contentType="text/html;charset=UTF-8" language="java" %>
<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="java.io.File"%>
<%@page import="java.lang.String"%>
<%@page import="java.io.IOException"%>
<%@page import="javax.xml.parsers.DocumentBuilderFactory"%>
<%@page import="javax.xml.parsers.DocumentBuilder"%>
<%@page import="javax.xml.parsers.ParserConfigurationException"%>
<%@page import="javax.xml.xpath.XPath"%>
<%@page import="javax.xml.xpath.XPathConstants"%>
<%@page import="javax.xml.xpath.XPathExpressionException"%>
<%@page import="javax.xml.xpath.XPathFactory"%>
<%@page import="org.w3c.dom.Document"%>
<%@page import="org.w3c.dom.NodeList"%>
<%@page import="org.w3c.dom.Node"%>
<%@page import="org.w3c.dom.Element"%>
<%
System.out.println("..............In read_xmlfile.jsp ..............");
String idvalue="";
String retval = "0";
int cnt=0;
try
   { 
		 idvalue=(String)request.getParameter("idval");
		 String path=(String)session.getAttribute("p_path");
		 //System.out.println(path);
		 File inputFile = new File(path + "//config//LOV/LRB_LOV.xml");
        
         DocumentBuilderFactory dbFactory = DocumentBuilderFactory.newInstance();
         DocumentBuilder dBuilder;
         dBuilder = dbFactory.newDocumentBuilder();
         Document doc = dBuilder.parse(inputFile);
         doc.getDocumentElement().normalize();

         XPath xPath =  XPathFactory.newInstance().newXPath();

         String expression = "/lov/lovquery";        
         NodeList nodeList = (NodeList) xPath.compile(expression).evaluate(doc, XPathConstants.NODESET);

         for (int i = 0; i < nodeList.getLength();i++) 
		 	{
          		Node nNode = nodeList.item(i);
 	            	if (nNode.getNodeType() == Node.ELEMENT_NODE) 
					{
              			 Element eElement = (Element) nNode;
						 String s1=eElement.getAttribute("id");
						 s1=s1.toLowerCase();
						 String s2=idvalue.toLowerCase();
							if(s1.equals(s2))
								{
									retval="1";
									break;
								}
					}
			}
	}
catch (Exception ex) {
        ex.printStackTrace();
    }
out.println(retval);
%>