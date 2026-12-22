<%! String res="Success";%>
<%@page import="java.lang.*"%>
<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="java.io.File"%>
<%@page import="java.io.FileInputStream"%>
<%@page import="java.io.FileOutputStream "%>
<%@page import="org.apache.commons.io.*"%>
<%@page import="Decoder.*"%>

<%
	System.out.println("Start in uploadTextfile.jsp ");

	String filenm= request.getParameter("filename");
System.out.println("=======filenm===="+request.getParameter("filename"));

	String base64data=request.getParameter("datastrg");
System.out.println("=======base64data===="+request.getParameter("datastrg"));

	//String base64data="";
	FileInputStream is = null;
    FileOutputStream os =null;
	try {	
		    BASE64Decoder decoder = new BASE64Decoder(); 
System.out.println("=======decoder ===="+decoder );

			byte[] scan_filedata_array =decoder.decodeBuffer(base64data);
System.out.println("=======scan_filedata_array ===="+scan_filedata_array);
			String path=(String)session.getAttribute("p_path");
			System.out.println("=======path1111 ===="+path);
			String tempfiles=path+"config/tempxml/"+filenm;
			System.out.println("=====tempfiles ===="+tempfiles);
			System.out.println("File Read Start");
			File file=new File(tempfiles);
			FileOutputStream fos = new FileOutputStream(file); 
			fos.write(scan_filedata_array);
			fos.close();
			System.out.println("File Write Successfully");
		    res="success";
		}
		catch(Exception e){
			res="Error";
		 e.printStackTrace();
		}
	System.out.println("End in uploadTextfile.jsp ");
%>			
<%=res%>