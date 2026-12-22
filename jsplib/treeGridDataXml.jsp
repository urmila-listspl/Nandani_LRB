<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="java.lang.*"%>
<%@page import="java.beans.*"%>
<%@page import="java.sql.*"%>
<%@page import="java.io.File"%>
<%@page import="java.io.FileWriter"%>
<%@page import="java.io.FileReader"%>
<%@page import="javax.xml.parsers.DocumentBuilder"%>
<%@page import="javax.xml.parsers.DocumentBuilderFactory"%>
<%@page import="org.w3c.dom.Document"%>
<%@page import="org.w3c.dom.Element"%>
<%@page import="org.w3c.dom.Node"%>
<%@page import="org.w3c.dom.NodeList"%>
<%@page import="org.w3c.dom.NamedNodeMap"%>
<%@page import="javax.xml.transform.*"%>
<%@page import="javax.xml.transform.dom.*"%>
<%@page import="javax.xml.transform.stream.*"%>

<%
 //System.out.println("==========In treeGridDataXml ==========");
	int fileSequence = 0;
	String queryId =(String)request.getParameter("queryId");
	String valueStr =(String)request.getParameter("valueStr");
	String queryString =null;
	String sessionId = (String)request.getParameter("sessionid");
	String path=(String)session.getAttribute("p_path");
	
	String bsurl = (String)request.getParameter("bsurl");
	//System.out.print(sessionId+"  "+path+"   "+bsurl+"  "+queryId);
	String str = "";
	String res="";
	String treeGridXml=	path+"config//TREE//treeGrid.XML";
  	try
      {
		File file = new File(treeGridXml);
		DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
		DocumentBuilder db = dbf.newDocumentBuilder();
		Document doc = db.parse(file);
		doc.getDocumentElement().normalize();
		NodeList nodeLst = doc.getElementsByTagName("treeGrid");
		for (int s = 0; s < nodeLst.getLength(); s++)
		{
			Node fstNode = nodeLst.item(s);
			
			Element fstElmnt = (Element) fstNode;
			NodeList nodesecLst = fstElmnt.getElementsByTagName("treeGridQuery");
			for (int no = 0; no < nodesecLst.getLength(); no++)
			{
				Node fstsubNode = nodesecLst.item(no);
				NamedNodeMap queryIdTag=fstsubNode.getAttributes();
				if(queryIdTag.item(0).getNodeValue().indexOf(queryId)>-1)
				if (fstsubNode.getNodeType() == Node.ELEMENT_NODE)
				{
					Element fstsubElmnt = (Element) fstsubNode;
					NodeList fstNmElmntLst = fstsubElmnt.getElementsByTagName("query");
					Element fstNmElmnt = (Element) fstNmElmntLst.item(0);
					NodeList fstNm = fstNmElmnt.getChildNodes();
					queryString = ((Node) fstNm.item(0)).getNodeValue();
					break;
				}
			}
		}
	//System.out.println("=queryString="+queryString);
		int cnt=1;
		try
		{
		String valueStrArray[] =valueStr.split("~");
		while(queryString.indexOf("%"+cnt+" ")!=-1)
		{
			queryString=queryString.replaceAll("%"+cnt+" ",valueStrArray[cnt-1]+" ");
			cnt++;
		}
		}
		catch(Exception e){}
	System.out.println("=queryString="+queryString);
		Connection cn =(java.sql.Connection)session.getAttribute("p_conn");
		PreparedStatement ps1 = cn.prepareStatement("update sequences_mst_gen "+
							 " set sqm_curseqno = sqm_curseqno + 1 "+
						   " where sqm_name = 'FILENM_SEQ' "+
							 " and sqm_module = 'GEN'");
		ps1.executeUpdate();
		PreparedStatement ps2 = cn.prepareStatement("select sqm_curseqno "+
							 " from sequences_mst_gen "+
							" where sqm_name = 'FILENM_SEQ' "+
							 " and sqm_module = 'GEN'");
		ResultSet rs2=ps2.executeQuery();
		if(rs2.next())
		{
			fileSequence = rs2.getInt(1);
			if(fileSequence==32000)
			{
			PreparedStatement ps3 = cn.prepareStatement("update sequences_mst_gen "+
										 " set sqm_curseqno = 0 "+
									   " where sqm_name = 'FILENM_SEQ' "+
										 " and sqm_module = 'GEN'");
			ps3.executeUpdate();
			}
		}
		cn.commit();
		String xmlName=queryId+"_"+sessionId+"_"+fileSequence+".XML";
		String treeFileName = path+"config//tempxml//tree_"+xmlName;
		String fileName = path+"config//tempxml//"+xmlName;
		String baseurl = bsurl+"//config//tempxml//tree_"+xmlName;
		PreparedStatement ps = cn.prepareStatement(queryString);
		ResultSet rs=ps.executeQuery();
		ResultSetMetaData rsmd= rs.getMetaData();
		int flag=0;
		File treeFileObject = new File(treeFileName);
		FileWriter treeFileWriterObject=new FileWriter(treeFileObject);
		File fileObject = new File(fileName);
		FileWriter fileWriterObject=new FileWriter(fileObject);
		
		PreparedStatement treeps = cn.prepareStatement(queryString);
		ResultSet treers=treeps.executeQuery();
		PreparedStatement treeps_1 = cn.prepareStatement(queryString);
		ResultSet treers_1=treeps_1.executeQuery();
		ResultSetMetaData treersmd= treers.getMetaData();
		str = "<rows>";
		int curlevel=0;
		int nxtlevel=0;
		int itemNo=1;
		while (treers.next())
		{
			flag=1;
			curlevel=Integer.parseInt(treers.getString(1));
			try
			{
		    	treers_1.next();
				nxtlevel=Integer.parseInt(treers_1.getString(1));
				if(itemNo==1)
				{
		    		treers_1.next();
					nxtlevel=Integer.parseInt(treers_1.getString(1));
				}
			}
			catch (Exception e1){nxtlevel=1;}			
			//System.out.println(curlevel+"==="+nxtlevel+"==="+flag);
			str =str+"\n<row id="+'"'+itemNo+'"'+">";
			for(int i=2;i<=treersmd.getColumnCount();i++)
			{
			    String value=treers.getString(i);
			    if(treers.wasNull())
				{
				   value="";
				}
				str = str+"\n<cell image='folder.gif' id='"+treersmd.getColumnName(i)+"'"+">"+value+"</cell>";
			}
			str=str+"\n<cell id='dummy1'>"+baseurl+"</cell>";
			str=str+"\n<cell id='dummy2'>"+itemNo+"</cell>";
			String str_1=str;
			for(int j=curlevel;j>=nxtlevel;j--)
			{
				str =str+"\n</row>";
			}
			str_1 =str_1+"\n</row>";	
			//System.out.println("Str"+str);		
			treeFileWriterObject.write(str);
			fileWriterObject.write(str_1);			
			itemNo++;
			str="";
		}
		str = "\n</rows>";
		treeFileWriterObject.write(str);
		fileWriterObject.write(str);
		treeFileWriterObject.close();
		fileWriterObject.close();
//		System.out.println("flag"+flag);
		if(flag==0)
		{
			xmlName="";
			treeFileName="";
			res="";
		}
		else
		{
			res="tree_"+xmlName;
		}
		//System.out.println("\n"+res+"==Finshing Cretaing Tree Grid XML for  queryId--"+queryId);
	}
	catch (Exception e)
	{
		System.out.println("\nError treeGridDataXml Not Done ==> "+e.getClass()+"\t"+e.getMessage());
	}
%>	
<%="#"+res.toString()%>