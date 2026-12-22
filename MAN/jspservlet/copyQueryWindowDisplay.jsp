<%
	System.out.println("-------------------In Copy Query Window Display.jsp------------------");
	
	String queryid = request.getParameter("qr_id");
%>
<html>
<head>
	<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
	<script src="../js/copyQueryWindowDisplay.js"></script>
	<script>
	function copyqueryData()
	{
		document.getElementById('return').disabled = true;
		document.getElementById('copyquery').disabled = true;
		
		var errorFlag = 0;
		var qryid = document.getElementById('queryid').value;
		var copyQueryId = '<%=queryid%>';
		
		var selectQry = "select count(*) from defrepqrymaphdr where drqmhdr_defid = '"+qryid+"' ";
		newExecuteQuery("selectQry","selectQry","jsplib/exeLoadData.jsp","n","MAN",'master',selectQry);
		var retCount  = Number(getResultData); 
		
		if(retCount == 0)
		{
			var joinQry = 	" insert into repqry_tbljoincond ";
				joinQry = joinQry + " ( ";
				joinQry = joinQry + " select '"+qryid+"', tblnm, tblcolumn1, joincolumn1, tblcolumn2, joincolumn2, tblcolumn3, joincolumn3, ";
				joinQry = joinQry + " tblcolumn4, joincolumn4, tblcolumn5, joincolumn5, selecttable, tqtype, tqid, aliasname, ";
				joinQry = joinQry + " tablesequence, entdt, entby, authdt, authby, status from repqry_tbljoincond ";
				joinQry = joinQry + " where qryid = '"+copyQueryId+"' ";
				joinQry = joinQry + " ) ";
				newExecuteQuery("joinQry","joinQry","jsplib/exeLoadData.jsp","n","MAN",'master',joinQry);
				var joinReturnResult = getResultData;
				if(isBlank(joinReturnResult))
					errorFlag = 1;
				
			var mapHdrQry = " insert into defrepqrymaphdr ";
				mapHdrQry = mapHdrQry + " ( ";
				mapHdrQry = mapHdrQry + " select drqmhdr_tablecode, '"+qryid+"', drqmhdr_query, drqmhdr_defname, drqmhdr_aliasname, "; 
				mapHdrQry = mapHdrQry + " drqmhdr_querytype, drqmhdr_grandsum, drqmhdr_savestatus, drqmhdr_querystatus, drqmhdr_tabletype, "; 
				mapHdrQry = mapHdrQry + " drqmhdr_groupcombt, drqmhdr_summpost, drqmhdr_tablealias, drqmhdr_extracond, t_selqry, t_selsumqry, "; 
				mapHdrQry = mapHdrQry + " t_strtab, t_whrcond, t_grpbyclaus, t_hvngcond, t_osgsumqry, t_ordbyclaus, t_grpsumqry1, t_grpsumqry2, "; 
				mapHdrQry = mapHdrQry + " t_grpsumqry3, t_totsumqry1, t_totsumqry2, t_totsumqry3, ";
				mapHdrQry = mapHdrQry + " drqmhdr_entdt, drqmhdr_entby, drqmhdr_authdt, drqmhdr_authby, drqmhdr_status ";
				mapHdrQry = mapHdrQry + " from defrepqrymaphdr where drqmhdr_defid = '"+copyQueryId+"' ";
				mapHdrQry = mapHdrQry + " ) ";
				newExecuteQuery("mapHdrQry","mapHdrQry","jsplib/exeLoadData.jsp","n","MAN",'master',mapHdrQry);
				var joinReturnMapHdr = getResultData;
				if(isBlank(joinReturnMapHdr))
					errorFlag = 1;
				
			var mapTlrQry = " insert into defrepqrymaptlr ";
				mapTlrQry = mapTlrQry + " ( ";
				mapTlrQry = mapTlrQry + " select drqm_tablecode, drqm_colomncode, drqm_select, drqm_dispseq, drqm_sortorder, ";
				mapTlrQry = mapTlrQry + " drqm_countby, drqm_sumof, drqm_avgof, '"+qryid+"', drqm_sortby, drqm_fieldtype, ";
				mapTlrQry = mapTlrQry + " drqm_expression, drqm_align, drqm_summary1, drqm_summary2, drqm_summary3, drqm_width, "; 
				mapTlrQry = mapTlrQry + " drqm_cealiascode, drqm_cename, drqm_alsogrpfld, drqm_tablealias, "; 
				mapTlrQry = mapTlrQry + " drqm_fieldalias, drqm_fieldseq, drqm_entdt, drqm_entby, drqm_authdt, drqm_authby, drqm_status ";
				mapTlrQry = mapTlrQry + " from defrepqrymaptlr where drqm_defid = '"+copyQueryId+"' "; 
				mapTlrQry = mapTlrQry + " ) ";
				newExecuteQuery("mapTlrQry","mapTlrQry","jsplib/exeLoadData.jsp","n","MAN",'master',mapTlrQry);
				var joinReturnMapTlr = getResultData;
				if(isBlank(joinReturnMapTlr))
					errorFlag = 1;
				
			var filterMapQry = " insert into datafiltermap "; 
				filterMapQry = filterMapQry + " ( ";
				filterMapQry = filterMapQry + " select dfm_tablecode, dfm_columncode, dfm_cmpoprtr, dfm_valuefrom, dfm_valueto, '"+qryid+"',  ";
				filterMapQry = filterMapQry + " dummy, dfm_filteron, dfm_expression, dfm_aliasname, ";
				filterMapQry = filterMapQry + " dfm_name, dfm_title, dfm_seqno, dfm_entdt, dfm_entby, dfm_authdt, dfm_authby, dfm_status, dfm_aliascode ";
				filterMapQry = filterMapQry + " from datafiltermap where dfm_defid = '"+copyQueryId+"' ";
				filterMapQry = filterMapQry + " ) ";
				newExecuteQuery("filterMapQry","filterMapQry","jsplib/exeLoadData.jsp","n","MAN",'master',filterMapQry);
				var joinReturnFilterMap = getResultData;
				if(isBlank(joinReturnFilterMap))
					errorFlag = 1;
				
			var groupSetQry  = " insert into groupingsets ";
				groupSetQry  = groupSetQry  + " ( ";
				groupSetQry  = groupSetQry  + " select gs_tablealiasname1, gs_group1, gs_expression1, gs_tablealiasname2, gs_expression2,  ";
				groupSetQry  = groupSetQry  + " gs_group2, gs_group3, gs_expression3, gs_tablealiasname3, gs_group4, gs_expression4, "; 
				groupSetQry  = groupSetQry  + " gs_group5, gs_expression5, gs_tablealiasname4, ";
				groupSetQry  = groupSetQry  + " gs_tablealiasname5, gs_defid, gs_seqno, '"+qryid+"', gs_entdt, gs_entby, gs_authdt, gs_authby, gs_status ";
				groupSetQry  = groupSetQry  + " from groupingsets where gs_qryid = '"+copyQueryId+"' ";
				groupSetQry  = groupSetQry  + " ) ";
				newExecuteQuery("groupSetQry","groupSetQry","jsplib/exeLoadData.jsp","n","MAN",'master',groupSetQry);
				var joinReturnGroupSet = getResultData;
				if(isBlank(joinReturnGroupSet) && joinReturnGroupSet < 0)
					errorFlag = 1;
					
			 if(errorFlag == 1)
			 {
				document.getElementById('querystatus').value = 'Error Occured ';	

				var deleteJoinQry        = " delete from repqry_tbljoincond where qryid ='"+qryid+"' ";
				newExecuteQuery("deleteJoinQry","deleteJoinQry","jsplib/exeLoadData.jsp","n","MAN",'master',deleteJoinQry);
				
				var deleteMapHdrQry      = " delete from defrepqrymaphdr where drqmhdr_defid = '"+qryid+"' ";
				newExecuteQuery("deleteMapHdrQry","deleteMapHdrQry","jsplib/exeLoadData.jsp","n","MAN",'master',deleteMapHdrQry);
				
				var deleteMapTlrQry      = " delete from defrepqrymaptlr where drqm_defid = '"+qryid+"' ";
				newExecuteQuery("deleteMapTlrQry","deleteMapTlrQry","jsplib/exeLoadData.jsp","n","MAN",'master',deleteMapTlrQry);
				
				var deleteFilterMapQry   = " delete from datafiltermap where dfm_defid = '"+qryid+"' ";
				newExecuteQuery("deleteFilterMapQry","deleteFilterMapQry","jsplib/exeLoadData.jsp","n","MAN",'master',deleteFilterMapQry);
				
				var deleteGroupingSetQry = " delete from groupingsets where gs_qryid = '"+qryid+"' ";
				newExecuteQuery("deleteGroupingSetQry","deleteGroupingSetQry","jsplib/exeLoadData.jsp","n","MAN",'master',deleteGroupingSetQry);
			 }
			 else if(errorFlag == 0)
			 	document.getElementById('querystatus').value = 'Generated Successfully';
			 
		}		
		else if(retCount == 1)
		{
			alert('Query Definition Is Already Present For This Query Id :- '+qryid);
		}
   	    
		document.getElementById('return').disabled = false;
		document.getElementById('copyquery').disabled = false;
	}
	function extraFieldBlur(obj)
	{
		var queryid = obj.value;
		obj.value = queryid.toUpperCase();	
	}
	</script>
	<link rel="stylesheet" href="../../csslib/common.css">
	<title>Copy Query</title>
</head>
<body class="form_bgcolor" onLoad="doOnProgramLoad()">
	<form id="copyQueryWindowDisplay" name="copyQueryWindowDisplay" method="post" action="../../jsplib/commonSaveData.jsp">
	<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
	<center>
	<table>
			<tr>
			 	 <td><label id="lbl_queryid">New Query Id</label></td>
				 <td><input name="queryid" id="queryid"  class="largecodechar_property" onFocus="doOnFieldFocus(this)" onBlur="extraFieldBlur(this)"></td>
			</tr>
			<tr>	 
			 	 <td><label id="lbl_querystatus">Query Status</label></td>
				 <td><input name="querystatus" id="querystatus"  class="largecodechar_property" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" disabled="disabled"></td>
			</tr>
			<br />
			<tr>
				 <td></td>
				 <td align="right"> <input type="button" value="Copy Query"  id="copyquery"  name="copyquery" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="copyqueryData()"/> <input type="button" value="Return"  id="return"  name="return" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="window.close()"/>
				 </td>
			</tr>
	</table>
	</center>
	<table id="hidden_tab" name="hidden_tab">
	</table>

	</form>
</body>
</html>