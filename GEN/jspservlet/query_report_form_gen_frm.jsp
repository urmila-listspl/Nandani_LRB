<html>
<head>
   <title>Query/Report Form</title>
</head>
	<link rel="stylesheet" href="../../csslib/common.css">
	<link rel="stylesheet" type="text/css" href="../../jslib/dhtmlxSuite_v412_pro/codebase/dhtmlx.css">
	<script type="text/javascript" src="../../jslib/dhtmlxSuite_v412_pro/codebase/dhtmlx.js"></script>
	<script src="../../jslib_fin/library.js"></script>
	<script src="../../jslib_fin/keyListener.js"></script>
	<script src="../../jslib_fin/gridFunctions.js"></script>
	<script src="../js/query_report_form_gen_frm.js"></script> 
<body class="form_bgcolor" onLoad="doOnLoad()">
    <form action="../../jsplib/saveData.jsp" method="post" name="query_report_form_gen_frm"  id="query_report_form_gen_frm" class="form_bgcolor">
 	  <jsp:include page="../../jsplib/header_frm.jsp" flush="true"/>
		<br>
		<div  mode="top" id="data_tabbar" oninit="onTabInt()"  tabheight="25" tabstyle="winScarf" class="dhtmlxTabBar" imgpath="../../images/"  style="width:986px; height:495px;" >
		  <div id="queryParameter" name="Query Parameter" style="height:100%;width:100%" >
		  <center>
		  	<table align="center">
			   <tr>
			   	  <td ><div align="right">
			   	    <label id="lbl_qrdf_prgid">Query/Report ID</label>
			   	    </div></td>
				  <td><input type="text" name="qrdf_prgid" id="qrdf_prgid" class="largecodechar_property" onBlur="callValidate(this)" onFocus="callCurrentObject(this)"></td>
				  <td>
				  <input type="text" name="qrdf_desc" id="qrdf_desc" class="nmordesc_property" readonly="true">
				  <input type="hidden" name="qrdf_param" id="qrdf_param" value="<%=request.getParameter("param")%>">
			   	  <input type="hidden" name="qrdf_dbprocwithprm" id="qrdf_dbprocwithprm">
				  <input type="hidden" id="module_name" name="module_name" value="<%=request.getParameter("module")%>">
				  <input type="hidden" name="qrdf_linkedqry" id="qrdf_linkedqry">
				  </td>
				  </tr>
			</table>
			<table id="parameter_mst1" name="parameter_mst1" ></table>
			<center>
				<input type="button" name="fetch_query" id="fetch_query" value="Fetch Query" onClick="call_QueryorReport()">
			</center>
		 </center>
		</div>
		<div id="queryData" name="Query Data" style="height:100%;width:100%" >
			  <center>
				<table name="tab_qry" id="tab_qry" border="1px" bordercolor="#B1C3BE" align="center">
				</table>
				<table>
			<tr>
				<td>
					<div id="pagingArea" name="pagingArea">
					</div>
				</td>
				
			</tr>
		</table>
			  </center>
		 </div>
 	    </div>
		<jsp:include page="../../jsplib/footer_frm.jsp" />
	  </form>  
</body>
</html>
