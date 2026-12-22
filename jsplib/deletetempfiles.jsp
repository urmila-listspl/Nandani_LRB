<%@page import="commonClasses.*"%>
<%! String r="";%>
<%@page import="java.io.File"%>

<%
		String path=(String)session.getAttribute("p_path");
	
		
			String fname1=(String)session.getAttribute("p_path");
			String fname=fname1+"config/tempxml/";
			//System.out.println("Path is ="+fname);
			File file = new File(fname);        
   		    String[] myFiles;      
            if(file.isDirectory())
			{  
                myFiles = file.list();  
                for (int i=0; i<myFiles.length; i++) 
				{  
                    File myFile = new File(file, myFiles[i]);   
					System.out.println(myFile.getPath());
                    myFile.delete();  
                }  
             }  
			 
			fname=fname1+"REPORT/TempHtml/";
			System.out.println("Path is 2="+fname);
			File file2 = new File(fname);        
   		    if(file2.isDirectory())
			{  
                myFiles = file2.list();  
                for (int i=0; i<myFiles.length; i++) 
				{  
                    File myFile = new File(file2, myFiles[i]);   
					System.out.println(myFile.getPath());
                    myFile.delete();  
                }  
             } 
   			
			fname=fname1+"REPORT/TempExcel/";
			System.out.println("Path is 2="+fname);
			File file3 = new File(fname);        
   		    if(file3.isDirectory())
			{  
                myFiles = file3.list();  
                for (int i=0; i<myFiles.length; i++) 
				{  
                    File myFile = new File(file3, myFiles[i]);   
					System.out.println(myFile.getPath());
                    myFile.delete();  
                }  
             } 
			
			
				
%>			
<%=r %>