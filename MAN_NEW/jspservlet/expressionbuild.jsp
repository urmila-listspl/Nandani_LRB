  <%	
	String path=(String)session.getAttribute("p_path");
	String textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"config//MAN//","expressionbuild.xml"); 
%>
<html>
<head>
	<jsp:include page="../../jsplib/header_lib.jsp" flush="false"></jsp:include>
	<script src="../../jquery/jquery-1.9.1.js"></script>
	<script src="../js/expressionbuild.js"></script>
	<script>
		$( document ).ready(function() 
		{
			/*
    		$( '#add_grid1' ).on('click', function()
			{
				var cursorPosition = $('#expression').prop("selectionStart");
				alert("cursorPosition "+cursorPosition);
				/*
				var pos = 0;
				if("selectionStart" in el) 
				{
					pos = el.selectionStart;
				} 
				else if("selection" in document) 
				{
					el.focus();
					var Sel = document.selection.createRange();
					var SelLength = document.selection.createRange().text.length;
					Sel.moveStart("character", -el.value.length);
					pos = Sel.text.length - SelLength;
				}
				
				return cursorPosition;
			});
			*/
		});
	</script>
	<link rel="stylesheet" href="../../csslib/common.css">
	<title>Expression Builder</title>
</head>
<body class="form_bgcolor" onLoad="doOnProgramLoad()">
	<form id="expressionbuild" name="expressionbuild" method="post" action="../../jsplib/commonSaveData.jsp">
	<jsp:include page="../../jsplib/header_frm.jsp" flush="false"></jsp:include>
	<br>
	
	<center>
	<table>
		<tr>
			<td align="right">
				<input type="hidden" name="tablelist" id="tablelist" >
				<label id="lbl_qrybddef_tablecode">Expression</label>	
			</td>
			<td>				
				<input type="text" name="expression" id="expression" style="width:1145;height:25" onClick="doGet(this)" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" >
				<input type="hidden" id = "demo" name="demo"/>
			</td>
		</tr>
		
		<tr>
			<td colspan="2">
			<textarea name="dummy_expression" id="dummy_expression" rows="4" cols="150" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" readonly="readonly"></textarea>
			</td>
		</tr>
		<!--<tr>
			<td align="left">&nbsp;</td>
		</tr>-->
		
	</table>
	<table>
		<tr>
			<td align="left">&nbsp;</td>
		</tr>
		<tr>
			<td align="left" bgcolor="#CCCCCC" >&nbsp;Fields/Column</td>
			<td>&nbsp;&nbsp;</td>		
			<td align="left" bgcolor="#CCCCCC" >&nbsp;Filter Parameter</td>
		</tr>
		
		<tr>
			<td align="right">
				<input type="button" value="ADD"  id="add_grid1" name="add_grid1" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="Grid1Click()"/>
			</td>
			<td>&nbsp;&nbsp;</td>		
			<td align="right">
				<input type="button" value="ADD From Value"  id="add_grid2_from"  name="add_grid2_from" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="Grid2Click_From()"/>
				<input type="button" value="ADD To Value"  id="add_grid2_to"  name="add_grid2_to" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="Grid2Click_To()"/>
			</td>
		</tr>
		
		<tr>
			<td>
				<div id="qurybuilddeftlr" name="qurybuilddeftlr"  width="600" height="200" bordercolor="#CCCCCC">
				</div>
			</td>
			<td>&nbsp;&nbsp;</td>	
			<td>
				<div id="qurybuilddeftlrdummy" name="qurybuilddeftlrdummy"  width="600" height="200" bordercolor="#CCCCCC">
				</div>
			</td>
		</tr>
	</table>
			
	<!--<table>
		<tr>
			<td align="left">&nbsp;</td>
		</tr>
	</table>-->
			
	<table>
		<tr>
			<td align="left" bgcolor="#CCCCCC" >&nbsp;Database Functions</td>
			<td>&nbsp;&nbsp;</td>		
			<td align="left" bgcolor="#CCCCCC" >&nbsp;User Defined Functions</td>
		</tr>
		
		<tr>
			<td align="right">
				<input type="button" value="ADD"  id="add_grid3" name="add_grid3" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="Grid3Click()"/>
			</td>
			<td>&nbsp;&nbsp;</td>		
			<td align="right">
				<input type="button" value="ADD"  id="add_grid4"  name="add_grid14" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)" onClick="Grid4Click()"/>
			</td>
		</tr>
		
		<tr>
			<td>
				<div id="std_funct" name="std_funct"  width="600" height="200" bordercolor="#CCCCCC">
				</div>
			</td>
			<td>&nbsp;&nbsp;</td>
			<td>
				<div id="std_funct2" name="std_funct2"  width="600" height="200" bordercolor="#CCCCCC">
				</div>
			</td>
		</tr>
		
		<tr>
		 &nbsp;
		 </tr>
		 
		 <tr>
		 &nbsp;
		 </tr>
		 
	</table>
			
	</center>	 
	
	<!--<jsp:include page="../../jsplib/footer_frm.jsp" flush="false"></jsp:include>
	<table id="hidden_tab" name="hidden_tab">
	</table>-->

	</form>
</body>
</html>