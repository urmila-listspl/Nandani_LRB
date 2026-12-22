<%@page contentType="text/html;charset=UTF-8"%>
<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="java.lang.Integer"%>
<%@page import="java.util.Date"%>
<%@page import="java.text.DateFormat"%>
<%@page import="java.text.SimpleDateFormat"%>
<%@page import="com.google.gson.*"%>
<%!
String returnStr = null;
%>
<%
	String queryId  	  		 = null;
	String filename 	  		 = null;
	String path	    	  		 = null;
	String filepath 	  		 = null;
	String fileData       	     = null;
	java.sql.Connection cn       = null;
	java.sql.Statement statement = null;
	File file 			  	     = null;
    StringBuilder fileContents   = null;
    Scanner scanner 		     = null;
	String keywords 			 = null;
	try
	{
	
		queryId  	  		 = request.getParameter("queryid");
		filename 	  		 = request.getParameter("filename");
		path	    	  	 = (String)session.getAttribute("p_path");
		filepath 	  		 = path+"QUERY/"+filename+" ";
		fileData       	     = null;
		cn       			 = (java.sql.Connection) session.getAttribute("p_conn");
		statement 			 = cn.createStatement();
		file 			  	 = new File(filepath);
		fileContents   		 = new StringBuilder((int)file.length());
		scanner 		     = new Scanner(file);
		keywords 			 = "#delete#update#drop#truncate#alter#create";
	
		while(scanner.hasNextLine()) {
			fileContents.append(scanner.nextLine());
		}
	
		fileData 			  = fileContents.toString();	
		String fileRowData[]  = fileData.split("#");
		String keywordsData[] = keywords.split("#");
		int flag = 0;
		String prevQueryId    = fileRowData[0];
		
		for(int i=1;i<fileRowData.length;i++)
		{
			flag = 0;
			fileRowData[i] = fileRowData[i].replace("$"+prevQueryId+"$",queryId);
			fileRowData[i] = fileRowData[i].toUpperCase();
			for(int j=1;j<keywordsData.length;j++)
			{
				keywordsData[j] = keywordsData[j].toUpperCase();
				if(fileRowData[i].indexOf(keywordsData[j]) >= 0)
				{
					flag = 1;			
					break;
				}	
			}		
			if(flag == 0)	
				statement.addBatch(fileRowData[i]);
		}	
		
		cn.setAutoCommit(false);
		statement.executeBatch();
		cn.commit();
		returnStr = "Successfully Imported";
	}
	catch(Exception e){e.printStackTrace(); returnStr = "Error Occured : "+e.getMessage();}
	finally{
		if(scanner != null)
			scanner.close();
		if(statement != null)
			statement.close();
	}	
%>
<%=returnStr%>