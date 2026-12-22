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
<%@page import="java.text.SimpleDateFormat"%>

<%
	System.out.println("in createXml ");
	request.setCharacterEncoding("UTF-8");
	response.getCharacterEncoding();
	request.getCharacterEncoding();
	String setZeroValueFlag=request.getParameter("setZeroValueFlag");
    //String sqlStatementStr=request.getParameter("queryString");
    String tbnm =(String)request.getParameter("tbnm");
    String fldnm =(String)request.getParameter("fldnm");
    String lovflg = (String)request.getParameter("lovflg");
    String bsurl = (String)request.getParameter("bsurl");
    String sessionid = (String)request.getParameter("sessionid");
    String tableType=(String)request.getParameter("tableType");
    String path=(String)session.getAttribute("p_path");
	String sqlStatementStr =new String(request.getParameter("queryString").getBytes("ISO-8859-1"),"UTF-8");
	String xmlName="";
	int fileSeq=0;
	String valueStr="";
	int flag=0;
  	int rsCnt=0;

//  charachter replace start
	String charArray[]={"~","@@"};
	String replWithCharArray[]={"=","+"};
	for(int charCnt=0;charCnt<charArray.length;charCnt++)
	{
//		System.out.println("charArray = "+charArray[charCnt]);
		if (sqlStatementStr.indexOf(charArray[charCnt])!=-1)
		{
			sqlStatementStr=sqlStatementStr.replaceAll(charArray[charCnt],replWithCharArray[charCnt]);
		}
	}
//  charachter replace end
	Connection cn =(java.sql.Connection) session.getAttribute("p_conn");
	//System.out.println("\ncreateXml.jsp = cn == "+cn);
	try
	{
		sqlStatementStr = commonClasses.reportInWord.setDblinkOrUser(sqlStatementStr,cn);
	System.out.println("\ncreateXml.jsp = Query == "+sqlStatementStr);
		PreparedStatement ps=cn.prepareStatement(sqlStatementStr);
		//System.out.println("After PrepareStatement...............");
		String columnName="";
		String colVal="";
		String sqlStatementStrLCase=" "+sqlStatementStr.trim().toLowerCase();
		if(sqlStatementStrLCase.indexOf(" delete ")==0 || sqlStatementStrLCase.indexOf(" update ")==0 || sqlStatementStrLCase.indexOf(" insert ")==0 || sqlStatementStrLCase.indexOf(" create ")==0)
		{
			//System.out.println("\ncreateXml.jsp = delete update insert "+sqlStatementStr);
			xmlName=""+ps.executeUpdate();
			cn.commit();
			ps.close();
			//System.out.println("\ncreateXml.jsp = delete update insert "+xmlName);
		}
		else // start select statement
		{
			//System.out.println("\ncreateXml.jsp = Query == "+sqlStatementStr);
			ResultSet rs=ps.executeQuery();
			//System.out.println("after Executing query............");
			ResultSetMetaData rsmd= rs.getMetaData();
			int noOfColumns=rsmd.getColumnCount();
			//System.out.println(noOfColumns+" "+rsmd+" "+fldnm);
			if(!fldnm.equals("nill")) // start if check fldnm not nill
			{
			
				while(rs.next()) // start record reading 
				{
					flag=1;
					for(int colCnt=0;colCnt<noOfColumns;colCnt++) // start column count for loop
					{
						int columnCnt=colCnt+1;
						columnName=rsmd.getColumnName(columnCnt);
						String colType = rsmd.getColumnTypeName(columnCnt); 
						try
						{
					
						    if(colType.equals("CLOB"))
							{
								java.sql.Clob  myClob = rs.getClob(columnCnt);
								int length = (int) myClob.length();
								colVal = myClob.getSubString(1, length);
							}
							else
							{
								colVal=rs.getString(columnCnt);
							}
							if(rs.wasNull())
							{
								colVal = "";
							}
							else
							{
								colVal = colVal.trim();
							}
						}catch (Exception e){colVal="";}
						if(colCnt==0)
						{
							valueStr=valueStr+colVal;
						}
						else
						{
							valueStr=valueStr+"~"+colVal;
						}
					}// start column count for loop
					valueStr=valueStr+"#";
				}// end record reading 
				xmlName=valueStr;
				rs.close();
				ps.close();
			}// end if check fldnm not nill
			else
			{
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
		
				
				String fStr=tbnm+"_"+tableType+"_"+sessionid+"_"+fileSeq+".xml";
				String fTempStr="config//tempxml//";
				String fname = path+fTempStr+fStr;
				String baseurl = bsurl+fTempStr+fStr;
				xmlName=fStr;
				int rowId=1;
				String rowTag="row";
				String columnTag="";
				String rowIdName="";
				String columnIdName="id";
		//		System.out.println(" noOfColumns  "+noOfColumns);
				
				int noOfColumnsDtl=noOfColumns;
				DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
				DocumentBuilder builder = factory.newDocumentBuilder();
				Document doc= builder.newDocument();
				Element rowNode = doc.createElement("rows");
				doc.appendChild(rowNode);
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
			  
				while(rs.next())
				{
					flag=1;
					Element row = doc.createElement(rowTag);
					row.setAttribute(rowIdName,""+rowId);
					rowNode.appendChild(row);
					
					for(int colCnt=0;colCnt<noOfColumnsDtl;colCnt++)
					{
						int columnCnt=colCnt+1;
						if(colCnt<noOfColumns)
						{
							String colType = rsmd.getColumnTypeName(columnCnt);
							columnName=rsmd.getColumnName(columnCnt);
		//		System.out.println(" columnName  "+columnName);
							try
							{
								if(colType.equals("CLOB"))
								{
									java.sql.Clob  myClob = rs.getClob(columnCnt);
									int length = (int) myClob.length();
									colVal = myClob.getSubString(1, length);
								}
								else
								{
									colVal=rs.getString(columnCnt);
								}
								if(rs.wasNull())
								{
									colVal = "";
								}
								else
								{
									colVal = colVal.trim();
								}
							}catch (Exception e){colVal="";}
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
								   if(setZeroValueFlag.equals("y"))
								   {
								   		colVal = "0";
								   }
								   else
								   {
								   		colVal=""+rowId;
								   }
								   //System.out.println(rowId+" = "+setZeroValueFlag);
								}
						}
						Element node = doc.createElement(columnTag);
						node.setAttribute(columnIdName,columnName);

						//node.setAttribute(columnIdName,columnName);
						//node.setAttribute("editable","false");
						//node.setAttribute("filter","true");
						//node.setTextContent(columnTag,colVal);
						node.appendChild(doc.createTextNode(colVal));
						row.appendChild(node);
					}//for end of colCnt
					rowId++;
					
				}//while end of rs.next
				DOMSource domSource = new DOMSource(doc);
				TransformerFactory tf = TransformerFactory.newInstance();
				Transformer transformer = tf.newTransformer();
				transformer.setOutputProperty(OutputKeys.OMIT_XML_DECLARATION, "no");
				transformer.setOutputProperty(OutputKeys.METHOD, "xml");
				transformer.setOutputProperty(OutputKeys.ENCODING, "UTF-8");
				StreamResult sr = new StreamResult(fname);
				transformer.transform(domSource, sr);
				rs.close();
				ps.close();
				psSeqUpd.close();
				psSeq.close();
				rsSeq.close();
			}
			if(flag==0)
			{
			  xmlName="#";
			}
   			System.out.println("................................................in createXml.jsp="+xmlName);
		}
}
catch (Exception e)
{
   //e.printStackTrace();
	xmlName=e.toString();
	System.out.println("Error in createXml.jsp= "+e.getClass()+"\t"+e.getMessage());
	Date date = new Date();
	SimpleDateFormat sdfdate = new SimpleDateFormat("dd/MM/yyyy");
	SimpleDateFormat sdftime = new SimpleDateFormat("hh:mm:ss a");
	String formattedDate = sdfdate.format(date);
	String formattedTime = sdftime.format(date);
	String statement1="";
	String statement2="";
	String statement3="";
	sqlStatementStr=sqlStatementStr.replaceAll("'","''");
	if(sqlStatementStr.length()<4000)
	{
		statement1=sqlStatementStr;
	}
	else if(sqlStatementStr.length()<8000)
	{
		statement1=sqlStatementStr.substring(0,3999);
		statement2=sqlStatementStr.substring(3999);
	}
	else 
	{
		statement1=sqlStatementStr.substring(0,3999);
		statement2=sqlStatementStr.substring(3999,3999);
		statement3=sqlStatementStr.substring(7999);
	}
	String jspName=request.getParameter("frmjsp");
	String frm_name=request.getParameter("frmtitle");
	String entryby=request.getParameter("entryby");
	String insertStatement="insert into errorlog (erl_entryno,erl_jspname,erl_title,erl_msg";
	insertStatement=insertStatement+" ,erl_statement1, erl_statement2, erl_statement3";
	insertStatement=insertStatement+" ,erl_entby,erl_entdt,erl_enttime)";
	insertStatement=insertStatement+"values(errorlog_seq.nextval,'"+jspName+"','"+frm_name+"','"+e.getMessage()+"'";
	insertStatement=insertStatement+",'"+statement1+"','"+statement2+"',"+"'"+statement3+"'";
	insertStatement=insertStatement+",'"+entryby+"',to_date('"+formattedDate+"','dd/mm/yyyy'),'"+formattedTime+"')";
	
	PreparedStatement psIns=cn.prepareStatement(insertStatement);
	psIns.executeUpdate();
	cn.commit();
}
%>
<%="#"+xmlName.toString()%>
