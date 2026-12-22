<%@page contentType="text/html;charset=UTF-8"%>
<%@page import="java.lang.*"%>
<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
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
<%@page import="java.util.Date"%>;
<%@page import="java.text.DateFormat"%>;
<%@page import="java.text.SimpleDateFormat"%>;

<%
	request.setCharacterEncoding("UTF-8");
	response.getCharacterEncoding();
	request.getCharacterEncoding();
    String sqlStatementStr=request.getParameter("queryString");
    String tbnm =(String)request.getParameter("tbnm");
    String fldnm =(String)request.getParameter("fldnm");
    String lovflg = (String)request.getParameter("lovflg");
    String bsurl = (String)request.getParameter("bsurl");
    String sessionid = (String)request.getParameter("sessionid");
    String tableType=(String)request.getParameter("tableType");
    String path=(String)session.getAttribute("p_path");
	String xmlName="";
	int flag=0;
	/*Date date = new Date();
	SimpleDateFormat sdf = new SimpleDateFormat("ddmmyyyy-hhmmss-a");
	String formattedDate = sdf.format(date);
	session.setAttribute("p_loginDate",formattedDate);*/

	
  	int rsCnt=0;

//  charachter replace start
	String charArray[]={"~","@",":"};
	String replWithCharArray[]={"=","+","%"};
	String valueStr="";
	for(int charCnt=0;charCnt<charArray.length;charCnt++)
	{
		if (sqlStatementStr.indexOf(charArray[charCnt])!=-1)
		{
			sqlStatementStr=sqlStatementStr.replaceAll(charArray[charCnt],replWithCharArray[charCnt]);
		}
	}
//  charachter replace end
		System.out.println("createXml.jsp = Query == "+sqlStatementStr);
	try
	{
		Connection cn =(java.sql.Connection) session.getAttribute("p_conn");
		System.out.println("cn = "+cn);
	
		PreparedStatement ps=cn.prepareStatement(sqlStatementStr);
		int rowId=1;
		String rowTag="row";
		String columnTag="";
		String rowIdName="";
		String columnIdName="id";
		String columnName="";
		String colVal="";
		String sqlStatementStrLCase=" "+sqlStatementStr.toLowerCase();
		if(sqlStatementStrLCase.indexOf(" delete ")==0 || sqlStatementStrLCase.indexOf(" update ")==0 || sqlStatementStrLCase.indexOf(" insert ")==0)
		{
			xmlName=""+ps.executeUpdate();
			cn.commit();
		}
		else // start select statement
		{
			ResultSet rs=ps.executeQuery();
			ResultSetMetaData rsmd= rs.getMetaData();
			int noOfColumns=rsmd.getColumnCount();
			if(!fldnm.equals("nill")) // start if check fldnm not nill
			{
				while(rs.next()) // start record reading 
				{
					flag=1;
					for(int colCnt=0;colCnt<noOfColumns;colCnt++) // start column count for loop
					{
						int columnCnt=colCnt+1;
						columnName=rsmd.getColumnName(columnCnt);
//				System.out.println(" columnName  "+columnName);
						colVal=rs.getString(columnCnt);
						if(rs.wasNull())
						{
							colVal = "";
						}
						else
						{
							colVal = colVal.trim();
						}
						valueStr=valueStr+colVal+"#";
//				System.out.println(" columnName  "+columnName+"=colVal="+colVal);
					}// start column count for loop
					valueStr=valueStr+"~";
				}// end record reading 
				xmlName=valueStr;

			}// end if check fldnm not nill
			else // // start xml writing 
			{
				int fileSeq=0;
// file sequence start
				PreparedStatement psSeqUpd = cn.prepareStatement("update sequences_mst_gen "+
															 " set sqm_curseqno = decode(nvl(sqm_curseqno,0),32000,1,sqm_curseqno) + 1 "+
														   " where sqm_name = 'FILENM_SEQ' ");
				psSeqUpd.executeUpdate();
				cn.commit();
				PreparedStatement psSeq = cn.prepareStatement("select sqm_curseqno "+
															 " from sequences_mst_gen "+
															" where sqm_name = 'FILENM_SEQ' ");
				ResultSet rsSeq=psSeq.executeQuery();
				if(rsSeq.next())
				{
					fileSeq=rsSeq.getInt(1);
				}
// file sequence end
				String fStr=tbnm+"_"+sessionid+"_"+fileSeq+".XML";
				String fTempStr="/config//tempxml//";
				String fname = path+fTempStr+fStr;
				String baseurl = bsurl+fTempStr+fStr;
				xmlName=fStr;
				
				DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
				DocumentBuilder builder = factory.newDocumentBuilder();
				Document doc= builder.newDocument();
				Element rowNode = doc.createElement("rows");
				doc.appendChild(rowNode);
				
				int noOfColumnsDtl=noOfColumns;

				if (tableType.equals("master"))
				{
					rowIdName="no";
					columnTag="column";
					rowId=0;
				}
				else if (tableType.equals("detail"))
				{
					rowIdName="id";
					columnTag="cell";
					noOfColumnsDtl=noOfColumnsDtl+2;
				}
		  
				while(rs.next())//while start of rs.next
				{
					flag=1;
					Element row = doc.createElement(rowTag);
					row.setAttribute(rowIdName,""+rowId);
					rowNode.appendChild(row);
//		System.out.println(" rowId  "+rowId);
					
					for(int colCnt=0;colCnt<noOfColumnsDtl;colCnt++)
					{
						int columnCnt=colCnt+1;
						if(colCnt<noOfColumns)
						{
							columnName=rsmd.getColumnName(columnCnt);
//		System.out.println(" columnName  "+columnName);
							colVal=rs.getString(columnCnt);
							if(rs.wasNull())
							{
								colVal = "";
							}
							else
							{
								colVal = colVal.trim();
							}
						}
						else
						{
								if(noOfColumns==colCnt)
								{
								   columnName="dummy1";
								   colVal=baseurl.trim();
								}
								else
								{
								   columnName="dummy2";
								   colVal=""+rowId;
								}
						}
						Element node = doc.createElement(columnTag);
						node.setAttribute(columnIdName,columnName);
						node.appendChild(doc.createTextNode(colVal));
						row.appendChild(node);
					}//for end of colCnt
//		System.out.println("rowId == "+rowId+"====="+colnm+"====="+colVal_1);					

					rowId++;
					
				}//while end of rs.next
				DOMSource domSource = new DOMSource(doc);
				TransformerFactory tf = TransformerFactory.newInstance();
				Transformer transformer = tf.newTransformer();
				transformer.setOutputProperty(OutputKeys.OMIT_XML_DECLARATION, "no");
				transformer.setOutputProperty(OutputKeys.METHOD, "xml");
				transformer.setOutputProperty(OutputKeys.ENCODING, "UTF-8");
				StreamResult sr = new StreamResult(fname);
				transformer.transform(domSource,sr);
				psSeqUpd.close();
				psSeq.close();
				rsSeq.close();
				psSeqUpd=null;
				psSeq=null;
				rsSeq=null;
			}// end xml writing 
			rs.close();
			ps.close();
			rs=null;
			ps=null;
			if(flag==0)
			{
				xmlName="#";
			}
		}// end select statement
	  
   System.out.println("in createXml.jsp="+xmlName);
}
catch (Exception e)
{
   e.printStackTrace();
   System.out.println("in createXml.jsp="+e.toString());
}				
%>
<%="#"+xmlName.toString()%>
