<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import ="java.lang.*"%>
<%@page import="oxlistlib.*"%>
<%@page import="java.io.File"%>
<%@page import="javax.xml.parsers.DocumentBuilder"%>
<%@page import="javax.xml.parsers.DocumentBuilderFactory"%>
<%@page import="javax.xml.parsers.ParserConfigurationException"%>
<%@page import="javax.xml.transform.Transformer"%>
<%@page import="javax.xml.transform.TransformerException"%>
<%@page import="javax.xml.transform.TransformerFactory"%>
<%@page import="javax.xml.transform.dom.DOMSource"%>
<%@page import="javax.xml.transform.stream.StreamResult"%>

<%@page import="org.w3c.dom.Attr"%>
<%@page import="org.w3c.dom.Document"%>
<%@page import="org.w3c.dom.Element"%>

<%
	int srno ;
	String res=new String();
	String errdesc = new String();
	String user = new String("AML");
	String password = new String("AML");
	String connectString = new String();
    String forNameStr="";
    String dsnStr="";
	String filepath=request.getContextPath();
	int i = 1;
	int iLf = 10;
    char cLf = (char)iLf;
	System.out.println("1n create XML");
	
     // Create a new empty binary file, which will content XML output
	
    File outputFile = new File("E:\\Apache\\webapps\\ROOT\\AML\\config\\tempxml\\process_mess.xml");
    outputFile.createNewFile();
    FileWriter outfile = new FileWriter(outputFile);
	//java.sql.Connection cn=null;
	String dsn   = new String();
	try
	{
  //  Class.forName("oracle.jdbc.OracleDriver") ;
  //  connectString = "localhost:1521:XE";  // 172.100.30.1:1522:list10g
 //   dsn="jdbc:oracle:thin:"+user+"/"+password+"@"+connectString;
//    cn=java.sql.DriverManager.getConnection(dsn);
	//cn=(Connection)session.getAttribute("p_conn");
	Connection cn =(java.sql.Connection) session.getAttribute("p_conn");
	PreparedStatement ps=null;
	ResultSet rs=null;
    System.out.println("1");
	ps=cn.prepareStatement("select  srno , errmsg  from STALERTGEN_LOG_AML order by srno desc");
	rs=ps.executeQuery();
 //   System.out.println("2 original i = "+i);
    outfile.write("<rows>"+cLf);
	while(rs.next())
	{
	   srno  = rs.getInt(1);
	   errdesc= rs.getString(2);
	   outfile.write("<row>"+cLf);
       outfile.write("<cell id='SrNo'>" +(""+srno) +"</cell>"+cLf);
       outfile.write("<cell id='messsage'>" + errdesc +"</cell>"+cLf);
       outfile.write("</row>"+cLf);
	   
	   i++;
    }
	res=new String(""+i);
    outfile.write("</rows>"+cLf);
    rs.close();
    ps.close();
    outfile.close();
	//System.out.println ("file created " +i);
 }
catch (Exception e)
{
   e.printStackTrace();
} 
	
%>
<%=res.toString()%>