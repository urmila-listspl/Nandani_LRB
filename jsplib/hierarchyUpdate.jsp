<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%
    System.out.println("in hierarchyUpdate.jsp\n");
    String tableName =(String)request.getParameter("tableName");
    String code =(String)request.getParameter("code");
    String codeFieldName =(String)request.getParameter("codeFieldName");
    String hierarchyNoFieldName =(String)request.getParameter("hierarchyNoFieldName");
    String rowNumberFieldName =(String)request.getParameter("rowNumberFieldName");
    String levelFieldName =(String)request.getParameter("levelFieldName");
    String parentCodeFieldName =(String)request.getParameter("parentCodeFieldName");
    String noOfChildsFieldName =(String)request.getParameter("noOfChildsFieldName");
    String oldParentCode =(String)request.getParameter("oldParentCode");
    String newParentCode =(String)request.getParameter("newParentCode");
    String newParentCode1 =(String)request.getParameter("newParentCode");
    String parentCode ="";
	String selectQuery="";
	String whereCond="";
	String hieNo="",codeHieNo="",newParentHieNo="";
	int codeRowNo=1,codeLevel=1,newParentRowNo=1,newParentLevel=1;
	int hieRowNo=1,hieLevel=1;
	String res="Sucess";
    try
    {
        Connection cn=(Connection)session.getAttribute("p_conn");
		for(int i=0;i<2;i++)
		{
		   if(oldParentCode.equals(newParentCode))
		   {
			 break;
		   }
		  if(i==1)
		  {
			  if(oldParentCode.equals(""))
			  {
				 break;
			  }
			  code=oldParentCode;
		   }
        	selectQuery= "select "+ hierarchyNoFieldName+","+rowNumberFieldName+","+levelFieldName+ ",nvl("+parentCodeFieldName+",'*') from " + tableName +" where "+codeFieldName+"="+code;
//    System.out.println("1 selectQuery ="+selectQuery);
        	PreparedStatement ps=cn.prepareStatement(selectQuery);
        	ResultSet rs=ps.executeQuery();
			if(rs.next())
			{
			   codeHieNo=rs.getString(1);
			   codeRowNo=rs.getInt(2);
			   codeLevel=rs.getInt(3);
			   parentCode=rs.getString(4);
			   if(i==1)
			   {
			     newParentCode="'"+parentCode+"'";
			   }
			}
		   rs.close();
		   ps.close();
//   System.out.println("codeHieNo="+codeHieNo+" codeRowNo="+codeRowNo+" codeLevel="+codeLevel+" parentCode =" +parentCode+" newParentCode= "+newParentCode+" oldParentCode ="+oldParentCode);
			if(parentCode.equals(newParentCode) && i==0) 
			{
			     break;
			}
		    whereCond="";
			int rowNo=0;
		    whereCond=" where "+codeFieldName+"=nvl("+newParentCode+",'*')";
//    parent details row number,level,hie no
			selectQuery= "select "+ hierarchyNoFieldName+","+rowNumberFieldName+","+levelFieldName+ " from " + tableName +whereCond;
//    System.out.println("\n2 selectQuery="+selectQuery);
			PreparedStatement psNewParent=cn.prepareStatement(selectQuery);
			ResultSet rsNewParent=psNewParent.executeQuery();
			if(rsNewParent.next())
			{
				newParentHieNo=rsNewParent.getString(1);
				newParentRowNo=rsNewParent.getInt(2);
				newParentLevel=rsNewParent.getInt(3);
			}
			else
			{
			    if(i==0)
				{
					selectQuery= "select max("+rowNumberFieldName+") from " + tableName;
//    System.out.println("\n3 selectQuery="+selectQuery);
					PreparedStatement psMax=cn.prepareStatement(selectQuery);
					ResultSet rsMax=psMax.executeQuery();
					if(rsMax.next())
					{
					   newParentRowNo=rsMax.getInt(1)+1;
					}
				   rsMax.close();
				   psMax.close();
				   newParentHieNo=newParentRowNo+",";
				   newParentLevel=0;
			  }
			  else
			  {
			     newParentRowNo=codeRowNo;
				 newParentHieNo=codeHieNo;
				 newParentLevel=codeLevel;
			  }
			}
//    System.out.println("newParentHieNo="+newParentHieNo+" newParentRowNo="+newParentRowNo+" newParentLevel="+newParentLevel);
			rsNewParent.close();
			psNewParent.close();
//    number of child exist in parent
			String codeNewHieNo=newParentHieNo;
			int codeNewLevel=newParentLevel+1;
			int codeNewRowNo=newParentRowNo;
			int newCnt=1;
			if(i==0 && !newParentCode.equals(""))
			{
			selectQuery= "select count(1) cnt from " + tableName +" where nvl("+parentCodeFieldName+",'*')="+newParentCode;
//    System.out.println("\n4 selectQuery="+newParentCode+"===="+selectQuery);
            PreparedStatement psCnt=cn.prepareStatement(selectQuery);
            ResultSet rsCnt = psCnt.executeQuery();
			if(rsCnt.next())
			{
			   newCnt=rsCnt.getInt(1);
			   if(newCnt>0)
			   {
			     newCnt++;
			    codeNewHieNo=codeNewHieNo+newCnt+",";
			   }
			}
			rsCnt.close();
			psCnt.close();
			}
			selectQuery= "select "+ codeFieldName+","+parentCodeFieldName+","+hierarchyNoFieldName;
			selectQuery=selectQuery+" , "+rowNumberFieldName+ ","+levelFieldName+" from " + tableName;
			selectQuery=selectQuery+" where instr("+hierarchyNoFieldName+",'"+codeHieNo+"')=1 and "+codeFieldName+"!="+code;
			selectQuery=selectQuery+"order by "+rowNumberFieldName+","+hierarchyNoFieldName+","+noOfChildsFieldName;
  //  System.out.println("\n5 selectQuery="+selectQuery);
			PreparedStatement psHie=cn.prepareStatement(selectQuery);
			ResultSet rsHie=psHie.executeQuery();
			String parentCodeStr1="";
			newCnt=1;
			int noOfChilds=0;
			while(rsHie.next())
			{
			   String codeStr=rsHie.getString(1);
			   String parentCodeStr="'"+rsHie.getString(2)+"'";
			   String hieNoStr=rsHie.getString(3);
			   String hieNoArray[]=hieNoStr.split(",");
			   hieNoStr=hieNoArray[hieNoArray.length-1];
			   int curRowNo=rsHie.getInt(4);
			   hieLevel=rsHie.getInt(5);
// parent level and hier no
			   selectQuery= "select "+ levelFieldName+ ","+hierarchyNoFieldName+","+rowNumberFieldName+" from " + tableName +" where "+codeFieldName+"=nvl("+parentCodeStr+",'*')";
//    System.out.println("\n6 selectQuery="+selectQuery);
			   PreparedStatement psLevelHierNo=cn.prepareStatement(selectQuery);
			   ResultSet rsLevelHierNo=psLevelHierNo.executeQuery();
			   if(parentCodeStr.equals(code))
			   {
			     if(i==0)
				 {
				   hieLevel=codeNewLevel+1;
				 }
				 if(i==1)
				  {
				      hieLevel=codeNewLevel;
					  hieNo=codeNewHieNo+newCnt+",";
					  newCnt++;
				  }
				  else
				  {
					hieNo=codeNewHieNo+hieNoStr+",";
				  }
				 curRowNo=codeNewRowNo;
//   System.out.println("\n 1==i=="+i+"=hieLevel="+hieLevel+"=hieNo="+hieNo+"===codeStr=="+codeStr+"=== codeNewLevel=="+codeNewLevel);
			   }
			   else
			   {
				   if(rsLevelHierNo.next())
				   {
					 hieLevel=rsLevelHierNo.getInt(1)+1;
					 hieNo=rsLevelHierNo.getString(2);
					 curRowNo=rsLevelHierNo.getInt(3);
					 hieNo=hieNo+hieNoStr+",";
//   System.out.println("\n 2==i=="+i+"=hieLevel="+hieLevel+"=hieNo="+hieNo+"===codeStr=="+codeStr+"=== codeNewLevel=="+codeNewLevel);
				   }
			   }
// update rownumber,level and hier no uunder code hierarchy
			   selectQuery="select count(1) cnt from "+tableName+" where nvl("+parentCodeFieldName+",'*')='"+codeStr+"'";
			   PreparedStatement psNoOfChilds=cn.prepareStatement(selectQuery);
			   ResultSet rsNoOfChilds=psNoOfChilds.executeQuery();
			   if(rsNoOfChilds.next())
			   {
			      noOfChilds=rsNoOfChilds.getInt(1);
			   }
			   rsNoOfChilds.close();
			   psNoOfChilds.close();
			   
			   String updateQuery="update "+tableName+" set "+rowNumberFieldName+"="+curRowNo+","+levelFieldName+"="+hieLevel+","+hierarchyNoFieldName+"='"+hieNo;
			   updateQuery=updateQuery+"',"+noOfChildsFieldName+"="+noOfChilds+" where "+codeFieldName+"='"+codeStr+"'";
//    System.out.println("\n7 updateQuery="+updateQuery);
			   PreparedStatement psUpdate=cn.prepareStatement(updateQuery);
			   psUpdate.executeUpdate();
			   psUpdate.close();
			}
			// update code field
           if(i==0)
		   {
			   selectQuery="select count(1) cnt from "+tableName+" where nvl("+parentCodeFieldName+",'*')="+code+"";
			   PreparedStatement psNoOfChildsCode=cn.prepareStatement(selectQuery);
			   ResultSet rsNoOfChildsCode=psNoOfChildsCode.executeQuery();
			   if(rsNoOfChildsCode.next())
			   {
			      noOfChilds=rsNoOfChildsCode.getInt(1);
			   }
			   rsNoOfChildsCode.close();
			   psNoOfChildsCode.close();
			   String updateQuery="update "+tableName+" set "+parentCodeFieldName+"="+newParentCode+","+rowNumberFieldName+"="+codeNewRowNo+",";
			   updateQuery=updateQuery+noOfChildsFieldName+"="+noOfChilds+",";
			   updateQuery=updateQuery+levelFieldName+"="+codeNewLevel+","+hierarchyNoFieldName+"='"+codeNewHieNo+"' where "+codeFieldName+"="+code;
	//    System.out.println("\n8 updateQuery="+updateQuery);
			   PreparedStatement psUpdate=cn.prepareStatement(updateQuery);
			   psUpdate.executeUpdate();
			   psUpdate.close();
		   }
	       cn.commit();
		}
	    cn.commit();
    }
    catch(Exception e)
    {
        System.out.println(e.toString());
        res=res+e.toString();
        application.log(res);
    }	
	System.out.println("in hierarchyUpdate.jsp====="+res.toString());	
%>	
<%=res.toString()%>